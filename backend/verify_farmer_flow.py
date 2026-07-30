import json
import urllib.request

payload = json.dumps({
    'email': 'pomanesanskruti@gmail.com',
    'password': 'Sanskruti@123'
}).encode()
req = urllib.request.Request(
    'http://127.0.0.1:8001/auth/login',
    data=payload,
    headers={'Content-Type': 'application/json'}
)

with urllib.request.urlopen(req, timeout=15) as response:
    print('STATUS', response.status)
    print(response.read().decode())
