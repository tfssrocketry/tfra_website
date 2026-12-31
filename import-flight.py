"""Import approved flight samples into the local site. Time in seconds, altitude in metres."""
import argparse
import csv
import json
import math
from pathlib import Path

DATA = Path(__file__).resolve().parent / 'apps/web/src/data/club.json'

def samples(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        if path.suffix.lower() == '.csv':
            rows = list(csv.DictReader(stream))
        elif path.suffix.lower() == '.json':
            rows = json.load(stream)
        else:
            raise ValueError('Expected CSV or JSON')
    if not isinstance(rows, list) or len(rows) < 2:
        raise ValueError('Provide at least two measured samples')
    points = []
    for i, row in enumerate(rows, 1):
        point = {}
        for key in ('time', 'altitude'):
            value = row[key]
            if isinstance(value, bool) or not math.isfinite(float(value)):
                raise ValueError(f'Invalid {key} at sample {i}')
            point[key] = float(value)
        if point['time'] < 0 or (points and point['time'] <= points[-1]['time']):
            raise ValueError(f'Expected increasing elapsed seconds at sample {i}')
        for key in ('event', 'source'):
            if row.get(key):
                point[key] = str(row[key])
        points.append(point)
    return points

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('slug')
    parser.add_argument('file', type=Path)
    args = parser.parse_args()
    club = json.loads(DATA.read_text(encoding='utf8'))
    rocket = next((r for r in club['rockets'] if r['slug'] == args.slug), None)
    if not rocket:
        parser.error('Unknown rocket')
    rocket['telemetry'] = samples(args.file)
    tmp = DATA.with_suffix('.tmp')
    tmp.write_text(json.dumps(club, ensure_ascii=False, indent=2)+'\n', encoding='utf8')
    tmp.replace(DATA)
