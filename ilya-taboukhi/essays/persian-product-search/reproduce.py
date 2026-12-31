"""Persian product lookup, Ilya Taboukhi, 2026-12-31.
Run python3 reproduce.py > results.csv (UTF-8, Python 3.8 or later).
All examples are synthetic. Matching here only applies to these two labels.
"""
import csv
import itertools
import sys

catalog = {"A": "کیان ۱۲", "B": "کیان ۱-۲"}
digits = ["۱۲", "١٢", "12"]
separators = {"space": " ", "zwnj": "\u200c", "none": ""}
mapping = str.maketrans("كي١٢12", "کی۱۲۱۲", " \u200c")


def narrow(value):
    return value.translate(mapping)


rules = [lambda s: s, narrow, lambda s: narrow(s).replace("-", "")]


def matches(text, rule):
    return "+".join(k for k, label in catalog.items() if rule(label) == rule(text)) or "none"


def rows():
    for key, kaf, yeh, digits12, gap in itertools.product(catalog, "کك", "یي", digits, separators):
        code = ("-" if key == "B" else "").join(digits12)
        text = kaf + yeh + "ان" + separators[gap] + code
        yield [key, text, f"U+{ord(kaf):04X}", f"U+{ord(yeh):04X}", gap, f"U+{ord(digits12[0]):04X}",
               *(matches(text, rule) for rule in rules)]


if __name__ == "__main__":
    data = list(rows())
    assert len({r[1] for r in data}) == len(data) == 72
    assert sum(r[6] == r[0] for r in data) == 2
    assert all(r[7] == r[0] and r[8] == "A+B" for r in data)
    sys.stdout.reconfigure(encoding="utf-8", newline="")
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow(["expected", "query", "kaf", "yeh", "gap", "first_digit", "literal", "narrow", "no_hyphen"])
    writer.writerows(data)
