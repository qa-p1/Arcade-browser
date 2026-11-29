#!/usr/bin/env python3
"""updates.json for Firefox, Zen and LibreWolf: where the signed add-on of this release is, so an installed copy
updates itself (the manifest's update_url points at the latest release's copy of this file).

    scripts/updates-json.py VERSION path/to/Arcade-browser-firefox-VERSION.xpi > updates.json
"""
import hashlib
import json
import pathlib
import re
import sys

ADDON_ID = "{77b33901-3817-4946-8df0-1914a2850188}"
REPO = "qa-p1/Arcade-browser"

version, xpi = sys.argv[1], pathlib.Path(sys.argv[2])
if not re.fullmatch(r"\d+\.\d+\.\d+", version):
    sys.exit(f"{version} is not a release version")
digest = hashlib.sha256(xpi.read_bytes()).hexdigest()
link = f"https://github.com/{REPO}/releases/download/v{version}/Arcade-browser-firefox-{version}.xpi"
print(json.dumps({"addons": {ADDON_ID: {"updates": [{"version": version, "update_link": link, "update_hash": f"sha256:{digest}"}]}}}, indent=2))
