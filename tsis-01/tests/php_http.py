import http.cookiejar, os, re, urllib.error, urllib.parse, urllib.request
from html import unescape

base = os.environ["TSIS_QA_URL"]

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

def client():
    return urllib.request.build_opener(NoRedirect(), urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))

def request(browser, path, values=None, headers=None):
    encoded = urllib.parse.urlencode(values).encode() if values is not None else None
    call = urllib.request.Request(base + path, data=encoded, headers=headers or {})
    try:
        response = browser.open(call, timeout=4)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        return response.status, response.headers, response.read().decode()

def token(html):
    return re.search(r'name="csrf" value="([a-f0-9]+)"', html)[1]

visitor = client()
assert request(visitor, "/", headers={"Accept-Language":"ru-RU;q=0.8, kk-KZ;q=0.9"})[1]["Location"] == "/kk/"
assert request(visitor, "/", headers={"Accept-Language":"fr"})[1]["Location"] == "/en/"
for lang in ("en","kk","ru"):
    for page in ("", "about/", "projects/", "activities/", "plans/", "contact/", "privacy/"):
        status, _, html = request(visitor, f"/{lang}/{page}")
        assert status == 200 and f'<html lang="{lang}">' in html and "<title>" in html, (lang,page,status)
        for other in ("en","kk","ru"):
            assert f'hreflang="{other}" href="/{other}/{page}"' in html
    status, _, html = request(visitor, f"/{lang}/missing/")
    assert status == 404 and f'<html lang="{lang}">' in html
assert request(visitor,"/admin/inbox.php")[0] == 303

contact = "/en/contact/"
visitor = client()
_, headers, html = request(visitor,contact)
assert "HttpOnly" in headers["Set-Cookie"] and "SameSite=Lax" in headers["Set-Cookie"]
csrf = token(html)
fields = {"csrf":csrf,"name":"Local QA","email":"qa@example.test","message":"Literal <em>content</em> for QA."}
assert request(visitor,contact,{**fields,"csrf":"wrong"})[0] == 403
invalid = request(visitor,contact,{**fields,"email":"invalid"})
assert invalid[0] == 422 and 'value="Local QA"' in invalid[2] and "Enter a valid email" in invalid[2]
assert request(visitor,contact,{**fields,"website":"filled"})[0] == 400
for _ in range(3):
    assert request(visitor,contact,fields)[0] == 303
    assert "Your message was saved" in request(visitor,contact)[2]
assert request(visitor,contact,fields)[0] == 429

admin = client()
login = "/admin/login.php?lang=en"
inbox = "/admin/inbox.php?lang=en"
logout = "/admin/logout.php?lang=en"
_, before, html = request(admin,login)
login_csrf = token(html)
assert request(admin,login,{"csrf":login_csrf,"email":"owner@example.test","password":"wrong"})[0] == 401
ok, after, _ = request(admin,login,{"csrf":login_csrf,"email":"owner@example.test","password":os.environ["TSIS_QA_PASSWORD"]})
assert ok == 303 and after["Set-Cookie"].split(";")[0] != before["Set-Cookie"].split(";")[0]
status, _, html = request(admin,inbox)
assert status == 200 and html.count("Local QA") == 3
assert "&lt;em&gt;content&lt;/em&gt;" in html and "Literal <em>" not in html
id_value = re.search(r'name="id" value="([0-9]+)"',html)[1]
admin_csrf = token(html)
assert request(admin,inbox,{"id":id_value,"csrf":"wrong"})[0] == 403
assert request(admin,inbox,{"id":id_value,"csrf":admin_csrf})[0] == 303
assert request(admin,inbox)[2].count("Local QA") == 2
assert request(admin,logout)[0] == 405
assert request(admin,logout,{"csrf":admin_csrf})[0] == 303
assert request(admin,inbox)[0] == 303
fresh = client()
limited_csrf = token(request(fresh,login)[2])
for _ in range(3):
    assert request(fresh,login,{"csrf":limited_csrf,"email":"owner@example.test","password":"wrong"})[0] == 401
assert request(fresh,login,{"csrf":limited_csrf,"email":"owner@example.test","password":"wrong"})[0] == 429
assert request(visitor,"/app/config.php")[0] == 404
print("PHP HTTP PASS: 21 pages, 3 localised 404s, locale negotiation, contact, CSRF, limits, login, rotation, inbox, deletion and logout.",flush=True)
