#!/usr/bin/env python3
"""Đồng bộ ngân hàng câu hỏi từ FORMAT_DE.md sang exam-data.js."""

import io
import json
import re
import tokenize
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC_MD = ROOT / "FORMAT_DE.md"
OUT_JS = ROOT / "exam-data.js"

NON_EXPR_END = {
    "import", "from", "as", "in", "not", "and", "or", "is", "while", "for",
    "if", "elif", "def", "return", "del", "raise", "yield", "with", "class",
    "pass", "break", "continue", "lambda",
}
CONTINUATION_KW = {"as", "in", "not", "and", "or", "is", "else", "elif", "if", "for"}


def format_py_snippet(code: str) -> str:
    """Tách đoạn Python viết liền 1 dòng thành nhiều dòng dễ đọc bằng tokenizer chuẩn."""
    try:
        toks = list(tokenize.generate_tokens(io.StringIO(code).readline))
    except tokenize.TokenError:
        return code

    lines = []
    cur_start = 0
    depth = 0
    indent = 0
    in_suite = False
    prev_tok = None

    for tok in toks:
        if tok.type in (tokenize.ENDMARKER, tokenize.NL, tokenize.NEWLINE, tokenize.ENCODING):
            continue
        if prev_tok is not None and depth == 0:
            if prev_tok.string == ";":
                part = code[cur_start:prev_tok.start[1]].strip()
                if part:
                    lines.append(("    " * indent) + part)
                cur_start = tok.start[1]
            elif prev_tok.string == ":" and in_suite:
                part = code[cur_start:prev_tok.end[1]].strip()
                if part:
                    lines.append(("    " * indent) + part)
                indent += 1
                in_suite = False
                cur_start = tok.start[1]
            else:
                prev_ends_expr = (
                    prev_tok.type in (tokenize.NUMBER, tokenize.STRING)
                    or prev_tok.string in (")", "]", "}")
                    or (prev_tok.type == tokenize.NAME and prev_tok.string not in NON_EXPR_END)
                )
                cur_starts_stmt = (
                    tok.type == tokenize.NAME and tok.string not in CONTINUATION_KW
                )
                if prev_ends_expr and cur_starts_stmt:
                    part = code[cur_start:tok.start[1]].strip()
                    if part:
                        lines.append(("    " * indent) + part)
                    cur_start = tok.start[1]

        if depth == 0 and tok.type == tokenize.NAME and tok.string in ("while", "for", "if", "def"):
            in_suite = True
        if tok.string in ("(", "[", "{"):
            depth += 1
        elif tok.string in (")", "]", "}"):
            depth -= 1
        prev_tok = tok

    tail = code[cur_start:].strip()
    if tail:
        lines.append(("    " * indent) + tail)
    return "\n".join(lines) if lines else code


def parse_groups(text: str) -> list[dict]:
    groups = []
    for m in re.finditer(r"^- \*\*Nhóm #(\d+)\s*[—–-]\s*(.+?):\*\*", text, flags=re.M):
        groups.append({"id": int(m.group(1)), "title": m.group(2).strip()})
    return groups


def parse_questions(text: str) -> list[dict]:
    blocks = re.split(r"(?=^\*\*Câu \d+:\*\*)", text, flags=re.M)
    questions = []

    for block in blocks:
        if not block.startswith("**Câu "):
            continue
        lines = [line.rstrip() for line in block.strip().splitlines() if line.strip()]
        head_match = re.match(r"^\*\*Câu (\d+):\*\*\s*(.+)$", lines[0])
        assert head_match, f"Không parse được tiêu đề: {lines[0]}"
        num = int(head_match.group(1))
        rest = head_match.group(2).strip()

        memo = False
        hot = False
        group = None
        while True:
            tag_match = re.match(r"^\[([^\]]+)\]\s*", rest)
            if not tag_match:
                break
            tag_text = tag_match.group(1)
            if "GHI NHỚ" in tag_text:
                memo = True
            elif "KHẢ NĂNG CAO" in tag_text:
                hot = True
            else:
                grp_match = re.search(r"Nhóm #(\d+)", tag_text)
                if grp_match:
                    group = int(grp_match.group(1))
            rest = rest[tag_match.end():]

        # Cắt tiền tố trùng lặp từ đề gốc (vd: "Câu 29. Câu 20: ")
        stem = re.sub(r"^(?:Câu\s+\d+[\.\:]\s*)+", "", rest).strip()

        code = ""
        trailing_code = re.search(r"\s+`([^`]+)`$", stem)
        if trailing_code:
            formatted = format_py_snippet(trailing_code.group(1))
            if "\n" in formatted:
                stem = stem[:trailing_code.start()].rstrip()
                code = formatted

        options = []
        answer_idx = -1
        keywords = []
        fenced_lines = []
        in_fence = False

        for line in lines[1:]:
            if line.startswith("```"):
                in_fence = not in_fence
                continue
            if in_fence:
                fenced_lines.append(line)
                continue

            if line.startswith("- *Keywords:*"):
                keywords = re.findall(r"`([^`]+)`", line)
                continue

            opt_match = re.match(r"^- (?:\*\*)?([A-Da-d])[\.\)]\s*(.+)$", line)
            if opt_match:
                label = opt_match.group(1).upper()
                opt_text = opt_match.group(2).strip()
                if line.startswith("- **") and opt_text.endswith("**"):
                    opt_text = opt_text[:-2].strip()
                is_correct = "✅" in opt_text
                opt_text = opt_text.replace("✅", "").strip()
                if is_correct:
                    assert answer_idx == -1, f"Câu {num} có hơn 1 đáp án đúng"
                    answer_idx = len(options)
                options.append({"label": label, "text": opt_text})

        if fenced_lines and not code:
            code = "\n".join(fenced_lines)

        assert stem, f"Câu {num} thiếu nội dung đề"
        assert len(options) >= 3, f"Câu {num} có ít hơn 3 phương án ({len(options)})"
        assert 0 <= answer_idx < len(options), f"Câu {num} thiếu đáp án đúng ✅"
        assert all(o["text"] and not o["text"].endswith("**") for o in options), f"Câu {num} lỗi làm sạch phương án"
        assert len(keywords) >= 1, f"Câu {num} thiếu Keywords"

        questions.append(
            {
                "num": num,
                "stem": stem,
                "code": code,
                "options": options,
                "answerIdx": answer_idx,
                "memo": memo,
                "hot": hot,
                "group": group,
                "keywords": keywords,
            }
        )

    return questions


def build_keyword_summary(questions: list[dict]) -> list[dict]:
    variants = defaultdict(Counter)
    q_counts = Counter()

    for q in questions:
        seen_lower = set()
        for kw in q["keywords"]:
            low = kw.lower()
            variants[low][kw] += 1
            if low not in seen_lower:
                q_counts[low] += 1
                seen_lower.add(low)

    summary = []
    for low, count in q_counts.items():
        if count >= 2:
            canonical = variants[low].most_common(1)[0][0]
            summary.append({"label": canonical, "count": count})

    summary.sort(key=lambda item: (-item["count"], item["label"].lower()))
    return summary


def main() -> None:
    text = SRC_MD.read_text(encoding="utf-8")
    groups = parse_groups(text)
    questions = parse_questions(text)
    keywords = build_keyword_summary(questions)

    nums = [q["num"] for q in questions]
    assert len(questions) > 0, "Không tìm thấy câu hỏi nào"
    assert len(nums) == len(set(nums)), "Có số thứ tự câu bị trùng"
    group_ids = {g["id"] for g in groups}
    for q in questions:
        if q["group"] is not None:
            assert q["group"] in group_ids, f"Câu {q['num']} trỏ tới Nhóm #{q['group']} không tồn tại"

    payload = {
        "total": len(questions),
        "groups": groups,
        "keywords": keywords,
        "questions": questions,
    }
    OUT_JS.write_text(
        "// Auto-generated from FORMAT_DE.md by sync_exam.py\n"
        f"window.EXAM_DATA = {json.dumps(payload, ensure_ascii=False, indent=2)};\n",
        encoding="utf-8",
    )

    memo_n = sum(1 for q in questions if q["memo"])
    hot_n = sum(1 for q in questions if q["hot"])
    grp_q_n = sum(1 for q in questions if q["group"] is not None)
    print(
        f"Synced {len(questions)} questions -> {OUT_JS.name} "
        f"(memo={memo_n}, groups={len(groups)}/{grp_q_n}q, hot={hot_n}, keywords>=2={len(keywords)})"
    )


if __name__ == "__main__":
    main()
