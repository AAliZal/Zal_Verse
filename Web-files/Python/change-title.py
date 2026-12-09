#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
HTML Title & Icon Fixer
Walk up until index.html is found, then update <title> and favicon
for all HTML files in the project.
"""

import re
import sys
import time
from pathlib import Path

# ===============================
#         Config
# ===============================

NEW_TITLE = "ZalVerse | زال‌ورس"
ROOT_ICON = "Web-files/More-photos/Farhang.png"

# Colors
RESET   = "\033[0m"
RED     = "\033[91m"
GREEN   = "\033[92m"
YELLOW  = "\033[93m"
BLUE    = "\033[94m"
MAGENTA = "\033[95m"
CYAN    = "\033[96m"
WHITE   = "\033[97m"
BOLD    = "\033[1m"

# Patterns
TITLE_PATTERN = re.compile(r"<title>.*?</title>", re.IGNORECASE | re.DOTALL)
ICON_PATTERN  = re.compile(r'<link[^>]*rel=["\']icon["\'][^>]*>', re.IGNORECASE)


# ===============================
# Helper Functions
# ===============================

def find_project_root(start: Path) -> Path:
    """
    Walk up from start until index.html is found.
    Returns the folder that contains index.html.
    """
    current = start.resolve()

    for _ in range(10):
        if (current / "index.html").is_file():
            return current

        parent = current.parent
        if parent == current:
            break
        current = parent

    # Fallback: one level above script folder
    return start.resolve().parent


def relative_icon_path(file_path: Path, root: Path) -> str:
    """
    Compute the relative icon path from the file to project root.
    - file in root            : Web-files/More-photos/Farhang.png
    - file in Web-files/      : ../Web-files/More-photos/Farhang.png
    - file in Web-files/sub/  : ../../Web-files/More-photos/Farhang.png
    """
    try:
        depth = len(file_path.relative_to(root).parent.parts)
    except ValueError:
        depth = 0

    prefix = "../" * depth
    return prefix + ROOT_ICON


def process_html(content: str, icon_href: str) -> str:
    """Replace (or add) <title> and favicon in the given HTML content."""

    # ---- Title ----
    if TITLE_PATTERN.search(content):
        content = TITLE_PATTERN.sub(f"<title>{NEW_TITLE}</title>", content, count=1)
    elif re.search(r"<head[^>]*>", content, re.IGNORECASE):
        content = re.sub(
            r"(<head[^>]*>)",
            lambda m: m.group(1) + f"\n    <title>{NEW_TITLE}</title>",
            content, count=1, flags=re.IGNORECASE
        )

    # ---- Favicon ----
    icon_tag = f'<link rel="icon" type="image/png" href="{icon_href}">'

    if ICON_PATTERN.search(content):
        content = ICON_PATTERN.sub(icon_tag, content, count=1)
    elif TITLE_PATTERN.search(content):
        content = TITLE_PATTERN.sub(
            lambda m: m.group(0) + "\n    " + icon_tag,
            content, count=1
        )
    elif re.search(r"<head[^>]*>", content, re.IGNORECASE):
        content = re.sub(
            r"(<head[^>]*>)",
            lambda m: m.group(1) + "\n    " + icon_tag,
            content, count=1, flags=re.IGNORECASE
        )

    return content


# ===============================
# Main
# ===============================

def main():
    start_time = time.time()

    # Locate project root
    script_dir = Path(__file__).resolve().parent
    root = find_project_root(script_dir)
    html_files = sorted(root.rglob("*.html"))

    # Banner
    print(
        GREEN + BOLD +
        """
╔══════════════════════════════════════════════╗
║         🔧 TITLE & ICON FIXER 🔧            ║
║           HTML Update Tool                   ║
╚══════════════════════════════════════════════╝
""" + RESET
    )

    # Project info
    print(CYAN + "=" * 50)
    print("              Project Information")
    print("=" * 50 + RESET)

    print(f"{BLUE}Project Root      : {WHITE}{root}")
    print(f"{BLUE}Script Path       : {WHITE}{script_dir}")
    print(f"{BLUE}HTML File Ha      : {WHITE}{len(html_files)}")
    print()

    if not html_files:
        print(RED + "No HTML file found ❌" + RESET)
        return 1

    # Processing
    print(YELLOW + "=" * 50)
    print("              Processing")
    print("=" * 50 + RESET)

    changed = 0
    skipped = 0
    errors  = 0

    for file in html_files:
        rel = file.relative_to(root)

        # Read
        try:
            original = file.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            try:
                original = file.read_text(encoding="utf-8-sig")
            except UnicodeDecodeError:
                print(f"{YELLOW}⚠️  Skip (encoding) : {WHITE}{rel}")
                skipped += 1
                continue
        except Exception as e:
            print(f"{RED}❌ Error read      : {WHITE}{rel} — {e}")
            errors += 1
            continue

        icon_href   = relative_icon_path(file, root)
        new_content = process_html(original, icon_href)

        if new_content != original:
            try:
                file.write_text(new_content, encoding="utf-8")
                print(f"{GREEN}✅ Change          : {WHITE}{rel}")
                print(f"   {CYAN}→ Icon Path    : {WHITE}{icon_href}")
                changed += 1
            except Exception as e:
                print(f"{RED}❌ Error write     : {WHITE}{rel} — {e}")
                errors += 1
        else:
            print(f"{YELLOW}—  No Change       : {WHITE}{rel}")
            skipped += 1

    # Summary
    scan_time = time.time() - start_time

    print()
    print(MAGENTA + "=" * 50)
    print("              Result")
    print("=" * 50 + RESET)

    print(f"{GREEN}Change Ha         : {WHITE}{changed}")
    print(f"{YELLOW}Skip Ha           : {WHITE}{skipped}")
    print(f"{RED}Error Ha          : {WHITE}{errors}")
    print(f"{CYAN}Kol HTML File Ha  : {WHITE}{len(html_files)}")
    print(f"{CYAN}Scan Time         : {WHITE}{scan_time:.3f} sec")
    print()

    print(GREEN + "=" * 50)
    print("          Done ✅")
    print("=" * 50 + RESET)

    return 0


if __name__ == "__main__":
    sys.exit(main())