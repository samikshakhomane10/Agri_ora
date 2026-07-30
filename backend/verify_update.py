import json
import urllib.request

payload = json.dumps({
    'name': 'Sanskruti Pomane',
    'village': 'Baramati',
    'district': 'Pune',
    'mobile': '9356098078'
}).encode()
req = urllib.request.Request(
    'http://127.0.0.1:8001/farmers/1',
    data=payload,
    headers={'Content-Type': 'application/json'},
    method='PUT'
)

with urllib.request.urlopen(req, timeout=15) as response:
    print('STATUS', response.status)
    print(response.read().decode())
