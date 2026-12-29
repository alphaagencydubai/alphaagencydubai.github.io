"""Run python3 verify.py from the folder containing dates.csv."""
import csv
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path
import sys
groups = defaultdict(list)
with Path('dates.csv').open(encoding='ascii') as f:
    for row in csv.DictReader(f):
        groups[row['locale']].append(row)
start = date(2026, 1, 1)
dates = [start + timedelta(days=n) for n in range(730)]
weekdays = 'MONDAY TUESDAY WEDNESDAY THURSDAY FRIDAY SATURDAY SUNDAY'.split()
assert set(groups) == {'fa-IR','ar-AE','en-US','en-GB'}
writer = csv.writer(sys.stdout, lineterminator='\n')
writer.writerow(['locale','label','first_date','second_date'])
for loc, rows in groups.items():
    assert [r['date'] for r in rows] == [d.isoformat() for d in dates]
    rules = {(r['first_day'], int(r['min_days'])) for r in rows}
    assert len(rules) == 1
    first, minimum = rules.pop()
    def week_one(year):
        # The week containing January N has at least N days in that year.
        jan = date(year, 1, minimum)
        return jan - timedelta(days=(jan.weekday()-weekdays.index(first)) % 7)
    labels = defaultdict(list)
    changed = 0
    for d, r in zip(dates, rows):
        assert r['calendar_label'] == d.isoformat()
        year = d.year + int(d >= week_one(d.year+1)) - int(d < week_one(d.year))
        if loc == 'en-GB':
            assert year == d.isocalendar()[0]
        label = f'{year:04}-{d.month:02}-{d.day:02}'
        assert label == r['mixed_label']
        labels[label].append(d)
        changed += year != d.year
    collisions = [k for k in labels if len(labels[k]) > 1]
    for k in sorted(collisions):
        assert len(labels[k]) == 2
        writer.writerow([loc, k, *labels[k]])
    print(loc, first, minimum, 'changed', changed, 'distinct', len(labels),
          'repeated', len(collisions), file=sys.stderr)
