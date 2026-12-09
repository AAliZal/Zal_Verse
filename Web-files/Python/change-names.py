#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Recursive rename of 18 robot images to English names.
Path: parent of script folder -> Robot-img folder -> all subfolders
"""

import sys
import time
import unicodedata
from pathlib import Path

# ===============================
#         Config
# ===============================

RENAMES = {
    'آرام - روز.png':            'calm-day.png',
    'آرام - شب.png':             'calm-night.png',
    'جدی - روز.png':             'serious-day.png',
    'جدی - شب.png':              'serious-night.png',
    'خوش آمد گو - روز.png':      'welcome-day.png',
    'خوش آمد گو - شب.png':       'welcome-night.png',
    'دوستانه - روز.png':         'friendly-day.png',
    'دوستانه - شب.png':          'friendly-night.png',
    'راهنما - روز.png':          'guide-day.png',
    'راهنما - شب.png':           'guide-night.png',
    'متفکر - روز.png':           'thinker-day.png',
    'متفکر - شب.png':            'thinker-night.png',
    'مشتاق - روز.png':           'eager-day.png',
    'مشتاق - شب.png':            'eager-night.png',
    'پیشنهاد دهنده - روز.png':    'offer-day.png',
    'پیشنهاد دهنده - شب.png':     'offer-night.png',
    'کنجکاو - روز.png':          'curious-day.png',
    'کنجکاو - شب.png':           'curious-night.png',
}

ALL_ENGLISH = set(RENAMES.values())

ROBOT_FOLDER_CANDIDATES = [
    "Robot-img", "Robot img", "Robot_img", "RobotImg",
    "robot-img", "robot img", "robotimg",
]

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


# ===============================
#         Helpers
# ===============================

def normalize(s):
    if not s:
        return ''
    s = s.replace('ي', 'ی').replace('ك', 'ک')
    s = s.replace('\u200c', '').replace('\u200d', '').replace('\ufeff', '')
    s = ' '.join(s.split())
    s = ''.join(c for c in unicodedata.normalize('NFD', s)
                if unicodedata.category(c) != 'Mn')
    return s.lower()


def build_lookup():
    lookup = {}
    for fa, en in RENAMES.items():
        n = normalize(fa)
        lookup[n] = en
        lookup[n.replace(' ', '')] = en
    return lookup


def find_robot_folder(base_dir: Path):
    for name in ROBOT_FOLDER_CANDIDATES:
        candidate = base_dir / name
        if candidate.exists() and candidate.is_dir():
            return candidate

    for d in base_dir.iterdir():
        if not d.is_dir():
            continue
        low = d.name.lower().replace(' ', '').replace('-', '').replace('_', '')
        if 'robot' in low and 'img' in low:
            return d

    return None


def rename_recursive(root: Path, lookup: dict):
    stats = {
        'renamed': [],
        'already': [],
        'conflict': [],
        'skipped': 0,
    }

    all_files = [p for p in root.rglob('*') if p.is_file()]

    for f in all_files:
        if f.suffix.lower() not in {'.png', '.jpg', '.jpeg', '.webp', '.gif'}:
            stats['skipped'] += 1
            continue

        n = normalize(f.name)
        n_nospace = n.replace(' ', '')

        new_name = lookup.get(n) or lookup.get(n_nospace)
        if not new_name:
            stats['skipped'] += 1
            continue

        new_path = f.parent / new_name

        if f.name == new_name:
            stats['already'].append(f)
            continue

        if new_path.exists():
            stats['conflict'].append((f, new_path))
            continue

        try:
            f.rename(new_path)
            print(
                f"  {GREEN}✅ Rename{WHITE}     : "
                f"{f.relative_to(root)}"
                f"  {CYAN}→{WHITE}  {new_name}"
            )
            stats['renamed'].append((f, new_path))
        except Exception as e:
            print(f"  {RED}❌ Error{WHITE}      : {f.relative_to(root)}  —  {e}")

    return stats


# ===============================
#           Main
# ===============================

def main():
    start_time = time.time()

    script_dir = Path(__file__).resolve().parent
    parent_dir = script_dir.parent

    # Banner
    print(
        GREEN + BOLD +
        """
╔══════════════════════════════════════════════╗
║        🖼️  ROBOT IMAGE RENAMER 🖼️           ║
║           Recursive Rename Tool              ║
╚══════════════════════════════════════════════╝
""" + RESET
    )

    # Project Info
    print(CYAN + "=" * 50)
    print("              Project Information")
    print("=" * 50 + RESET)

    print(f"{BLUE}Script Path       : {WHITE}{script_dir}")
    print(f"{BLUE}Parent Path       : {WHITE}{parent_dir}")

    robot_dir = find_robot_folder(parent_dir)

    if robot_dir is None:
        print()
        print(f"{RED}❌ Robot-img folder not found in:{RESET}")
        print(f"   {WHITE}{parent_dir}{RESET}")
        print()
        print(f"{YELLOW}Folders available in that path:{RESET}")
        for d in sorted(parent_dir.iterdir()):
            if d.is_dir():
                print(f"   {CYAN}📁 {WHITE}{d.name}")
        return 1

    print(f"{BLUE}Robot Folder      : {WHITE}{robot_dir}")
    print(f"{BLUE}Mode              : {WHITE}Recursive")
    print()

    # Processing
    print(YELLOW + "=" * 50)
    print("              Processing")
    print("=" * 50 + RESET)

    all_dirs = [d for d in robot_dir.rglob('*') if d.is_dir()]
    print(f"{CYAN}Subfolder Ha      : {WHITE}{len(all_dirs)}")
    print()

    lookup = build_lookup()
    stats = rename_recursive(robot_dir, lookup)

    # Result
    scan_time = time.time() - start_time

    print()
    print(MAGENTA + "=" * 50)
    print("              Result")
    print("=" * 50 + RESET)

    print(f"{GREEN}Rename Ha         : {WHITE}{len(stats['renamed'])}")
    print(f"{CYAN}Already Ha        : {WHITE}{len(stats['already'])}")
    print(f"{YELLOW}Conflict Ha       : {WHITE}{len(stats['conflict'])}")
    print(f"{BLUE}Skip Ha           : {WHITE}{stats['skipped']}")
    print(f"{CYAN}Scan Time         : {WHITE}{scan_time:.3f} sec")
    print()

    # Conflicts
    if stats['conflict']:
        print(YELLOW + "=" * 50)
        print("              Conflicts")
        print("=" * 50 + RESET)
        for old, new in stats['conflict']:
            print(f"  {YELLOW}⚠️  {WHITE}{old.relative_to(robot_dir)}")
            print(f"      {CYAN}→{WHITE} {new.name} exists — skipped")
        print()

    # Nothing found
    if not stats['renamed'] and not stats['already']:
        print(RED + "=" * 50)
        print("              No Match Found")
        print("=" * 50 + RESET)
        print(f"{YELLOW}No image matching the mood names was found.{RESET}\n")

        images = [p for p in robot_dir.rglob('*')
                  if p.is_file() and p.suffix.lower() in {'.png', '.jpg', '.jpeg', '.webp'}]

        if images:
            print(f"{CYAN}All image files found:{RESET}")
            for img in images[:50]:
                print(f"   {WHITE}• {img.relative_to(robot_dir)}")
            if len(images) > 50:
                print(f"   {YELLOW}... and {len(images) - 50} more")
        else:
            print(f"{RED}(No image files found in any subfolder!){RESET}")
        print()

    # Finish
    print(GREEN + "=" * 50)
    print("          Rename Completed ✅")
    print("=" * 50 + RESET)

    return 0


if __name__ == '__main__':
    sys.exit(main())