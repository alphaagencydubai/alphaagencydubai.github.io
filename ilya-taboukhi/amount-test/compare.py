"""Reproduce Ilya Taboukhi's 72 synthetic amount comparisons.

Requires Python 3.9+ and cases.json in the same directory as this file.
    python3 compare.py
    python3 compare.py --csv > comparison.csv
Optional: run node test.js > fresh.json, then python3 compare.py fresh.json
Inputs are test strings, not customer transactions. No network or dependencies.
"""
import argparse
import csv
import json
from pathlib import Path
import sys


def compare(path):
    data = json.loads(path.read_text(encoding="utf-8"))
    amounts = [2000037, 2000038, 125000, 125001, 7580, 10345000]
    digits = ["0123456789", "۰۱۲۳۴۵۶۷۸۹", "٠١٢٣٤٥٦٧٨٩"]
    separators = ["", ",", "\u066c", "\u202f"]
    if len(data) != 72:
        raise ValueError("Expected exactly 72 input cases")
    rows = []
    for n, row in enumerate(data):
        a, style = divmod(n, 12)
        d, g = divmod(style, 4)
        expected = amounts[a]
        label = f"A{a+1}-{d+1}{g+1}"
        original = format(expected, ",d").replace(",", separators[g])
        raw = original.translate(str.maketrans(digits[0], digits[d]))
        if (row["id"], row["expected"], row["input"]) != (label, expected, raw):
            raise ValueError(f"Unexpected fixture in row {n+1}")
        try:
            value = int(raw, 10)
        except ValueError:
            value = None
        # JS outputs come from test.js. Only Python int is executed here.
        rows.append(dict(id=label, input=raw, expected=expected,
                         js_number=row["number"], js_parseInt10=row["parseInt10"],
                         python_int10=value))
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("path", nargs="?", type=Path,
                        default=Path(__file__).with_name("cases.json"))
    parser.add_argument("--csv", action="store_true")
    args = parser.parse_args()
    rows = compare(args.path)
    totals = {}
    for method in ("js_number", "js_parseInt10", "python_int10"):
        counts = [0, 0, 0]
        for row in rows:
            v = row[method]
            idx = 2 if v is None else 0 if v == row["expected"] else 1
            counts[idx] += 1
        totals[method] = counts
    if totals != {"js_number": [6, 0, 66], "js_parseInt10": [6, 18, 48],
                  "python_int10": [18, 0, 54]}:
        raise ValueError(f"Unexpected results: {totals}")
    if args.csv:
        writer = csv.DictWriter(sys.stdout, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    else:
        print("method | exact | wrong integer | no integer")
        for method, counts in totals.items():
            print(method, *counts, sep=" | ")


if __name__ == "__main__":
    main()
