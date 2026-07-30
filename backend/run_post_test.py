import urllib.request
import urllib.parse

url = 'http://127.0.0.1:8000/products/add'
base_data = {
    'name': 'TestVeg',
    'category': 'Vegetables',
    'price': '10',
    'quantity': '5',
    'unit': 'kg',
    'farmer_name': 'Test Farmer',
    'location': 'TestLoc',
    'farmer_id': '1'
}

def post_form(url, data_dict):
    data = urllib.parse.urlencode(data_dict).encode()
    req = urllib.request.Request(url, data=data, method='POST')
    req.add_header('Content-Type', 'application/x-www-form-urlencoded')
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            print('STATUS', resp.status)
            print(resp.read().decode())
    except Exception as e:
        print('REQUEST_ERROR', repr(e))

def post_multipart(url, fields, files):
    boundary = '----WebKitFormBoundary7MA4YWxkTrZu0gW'
    crlf = '\r\n'
    lines = []
    for (key, val) in fields.items():
        lines.append('--' + boundary)
        lines.append(f'Content-Disposition: form-data; name="{key}"')
        lines.append('')
        lines.append(str(val))
    for (key, filename, content, mime) in files:
        lines.append('--' + boundary)
        lines.append(f'Content-Disposition: form-data; name="{key}"; filename="{filename}"')
        lines.append(f'Content-Type: {mime}')
        lines.append('')
        lines.append(content)
    lines.append('--' + boundary + '--')
    lines.append('')

    body = b''
    for item in lines:
        if isinstance(item, bytes):
            body += item + crlf.encode()
        else:
            body += item.encode() + crlf.encode()

    req = urllib.request.Request(url, data=body, method='POST')
    req.add_header('Content-Type', f'multipart/form-data; boundary={boundary}')
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            print('STATUS', resp.status)
            print(resp.read().decode())
    except Exception as e:
        print('REQUEST_ERROR', repr(e))


print('POST without file...')
post_form(url, base_data)

print('\nPOST with small test image...')
test_image_bytes = '\xff\xd8\xff\xdb'  # small fake JPEG header as string
files = [('image', 'test.jpg', test_image_bytes, 'image/jpeg')]
post_multipart(url, base_data, files)
