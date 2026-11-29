#!/usr/bin/env python3
"""Mozilla Add-ons (AMO) for the release: where a version of the add-on stands, and its signed file once approved.

    scripts/amo.py status VERSION          prints missing, unreviewed, public or disabled
    scripts/amo.py wait VERSION SECONDS    waits until VERSION is public (exit 0) or not yet (exit 3)
    scripts/amo.py download VERSION FILE   saves VERSION's signed file
    scripts/amo.py listing                 prints the add-on's public page

Reads the keys from AMO_JWT_ISSUER and AMO_JWT_SECRET. Only the Python standard library.
"""
import base64
import hashlib
import hmac
import json
import os
import secrets
import sys
import time
import urllib.error
import urllib.request

ADDON_ID = "{77b33901-3817-4946-8df0-1914a2850188}"
API = "https://addons.mozilla.org/api/v5"


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def token() -> str:
    issuer, secret = os.environ["AMO_JWT_ISSUER"], os.environ["AMO_JWT_SECRET"]
    now = int(time.time())
    head = b64(json.dumps({"alg": "HS256", "typ": "JWT"}).encode())
    body = b64(json.dumps({"iss": issuer, "jti": secrets.token_hex(16), "iat": now, "exp": now + 60}).encode())
    sig = hmac.new(secret.encode(), f"{head}.{body}".encode(), hashlib.sha256).digest()
    return f"{head}.{body}.{b64(sig)}"


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"Authorization": f"JWT {token()}", "User-Agent": "arcade-browser-release"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def version(v: str) -> dict | None:
    try:
        return json.loads(get(f"{API}/addons/addon/{ADDON_ID}/versions/v{v}/"))
    except urllib.error.HTTPError as e:
        if e.code == 404:
            return None
        raise


def status(v: str) -> str:
    found = version(v)
    return "missing" if found is None else str(found["file"]["status"])


def main() -> None:
    cmd, *args = sys.argv[1:] or ["help"]
    if cmd == "status":
        print(status(args[0]))
    elif cmd == "wait":
        deadline = time.time() + int(args[1])
        while (state := status(args[0])) != "public":
            if state in ("missing", "disabled") or time.time() > deadline:
                print(state)
                sys.exit(3)
            time.sleep(30)
        print(state)
    elif cmd == "download":
        found = version(args[0])
        if found is None or found["file"]["status"] != "public":
            sys.exit(f"{args[0]} has no approved file on Mozilla Add-ons")
        with open(args[1], "wb") as f:
            f.write(get(found["file"]["url"]))
    elif cmd == "listing":
        addon = json.loads(get(f"{API}/addons/addon/{ADDON_ID}/"))
        print(addon["url"])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
