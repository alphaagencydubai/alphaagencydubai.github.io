from itertools import combinations
from math import comb
import csv

def balanced(n):
    """Pick distinct pairs of digits, changing the diagonal every ten picks."""
    return [(i%10, (i%10 + i//10)%10) for i in range(n)]

def minimum(n):
    q,r=divmod(n,10)
    return 2*((10-r)*comb(q,2)+r*comb(q+1,2))

def count(items):
    return sum(a==c or b==d for (a,b),(c,d) in combinations(items,2))

def records():
    for n in range(1,101):
        rows=balanced(n)
        assert len(set(rows))==n
        natural=count([divmod(i,10) for i in range(n)])
        low=count(rows)
        assert low==minimum(n)<=natural<=comb(n,2)
        yield (n,comb(n,2),natural,low)

if __name__=='__main__':
    import sys
    w=csv.writer(sys.stdout,lineterminator='\n')
    w.writerow(('orders','all_pairs','consecutive_from_00','balanced_minimum'))
    w.writerows(records())
