import json
with open(r'C:\Users\USUARIO\.cache\opencode\browser-exports\f3ebc09ae56f0116a93f24d82516048341f0ccb4d3263913f227d8e314cfddf9\fb796706-0030-4724-866c-24fa529611b5\0\lighthouse.json', 'r', encoding='utf-8') as f:
    data = json.load(f)
audits = data.get('audits', {})
for aid, a in audits.items():
    score = a.get('score')
    if score is not None and score < 1:
        print(f'AUDIT: {aid}')
        print(f'  Title: {a.get("title")}')
        print(f'  Score: {score}')
        items = a.get('details', {}).get('items', [])
        for item in items[:5]:
            node = item.get('node', {})
            print(f'  Node: {str(node)[:200]}')
        print()