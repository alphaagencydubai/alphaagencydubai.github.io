"""Exhaustive non-wrapping intervals of two decimal digits. Python 3.8+."""
from collections import Counter
from pathlib import Path
from itertools import combinations
from math import comb
import csv


def matches(seq):
    # Count same row or same column. The rows and columns are disjoint as
    # sets of pairs because all endings within one group are distinct.
    return sum(comb(k, 2) for q in (1, 10)
               for k in Counter((x // q) % 10 for x in seq).values())


def direct(seq):
    # Cross-check as two-character zero-padded strings.
    digits = [f"{x:02d}" for x in seq]
    return sum((a == c) != (b == d) for (a,b),(c,d) in combinations(digits, 2))


def generate():
    for n in range(1,101):
        q,r = divmod(n,10)
        lower = 2*((10-r)*comb(q,2)+r*comb(q+1,2))
        sample = [10*(j%10)+(j%10+j//10)%10 for j in range(n)]
        assert len(set(sample)) == n and matches(sample) == direct(sample) == lower
        for start in range(101-n):
            seq = range(start,start+n)
            m = matches(seq)
            assert direct(seq) == m and lower <= m <= comb(n,2)
            yield (n, start, start+n-1, comb(n,2), m, lower, m-lower)


def main():
    rows = list(generate())
    assert len(rows) == 5050
    with (Path(__file__).parent/'windows.csv').open("w",newline="",encoding="utf-8") as f:
        writer=csv.writer(f,lineterminator="\n")
        writer.writerow("orders,first,last,all_pairs,one_digit_pairs,balanced_minimum,excess_pairs".split(","))
        writer.writerows(rows)
    freq = Counter(row[4] for row in rows if row[0]==20)
    assert freq == {75:8,76:16,79:16,84:16,91:16,100:9}
    print(len(rows), "windows verified. 20-order counts and frequencies:", sorted(freq.items()))


if __name__ == "__main__":
    main()
