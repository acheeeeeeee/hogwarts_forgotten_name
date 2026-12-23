from __future__ import annotations

import argparse
import json
from pathlib import Path

from docx import Document


FILE_ORDER = [
    ("world", "世界与游戏核心系统", "世界与游戏核心系统.docx"),
    ("story", "故事圣经与主线剧情数据库", "故事圣经与主线剧情数据库.docx"),
    ("npc", "NPC与人物关系数据库", "NPC与人物关系数据库.docx"),
    ("director", "AI剧情导演与世界运行系统", "AI剧情导演与世界运行系统.docx"),
    ("protocol", "AI运行协议与状态记忆系统", "AI运行协议与状态记忆系统.docx"),
]


def compile_documents(source_dir: Path, output_file: Path) -> None:
    documents = []
    for doc_id, title, suffix in FILE_ORDER:
        source = source_dir / f"霍格沃茨被遗忘的名字_{suffix}"
        if not source.exists():
            raise FileNotFoundError(f"缺少源文档：{source}")
        paragraphs = [p.text.strip() for p in Document(source).paragraphs if p.text.strip()]
        documents.append(
            {
                "id": doc_id,
                "title": title,
                "text": "\n".join(paragraphs),
                "charCount": sum(len(text) for text in paragraphs),
            }
        )

    payload = {
        "title": "霍格沃茨：被遗忘的名字",
        "compiledFrom": "桌面上的五份原始 DOCX 设定文档",
        "totalChars": sum(doc["charCount"] for doc in documents),
        "documents": documents,
    }
    output_file.parent.mkdir(parents=True, exist_ok=True)
    output_file.write_text(
        "window.HWFN_DATA = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"已写入 {output_file}（{payload['totalChars']} 字符）")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--source",
        type=Path,
        default=Path(r"C:\Users\Lenovo\Desktop\霍格沃茨：被遗忘的名字"),
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "js" / "world-data.js",
    )
    args = parser.parse_args()
    compile_documents(args.source, args.output)


if __name__ == "__main__":
    main()
