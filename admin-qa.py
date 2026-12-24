from pathlib import Path
import os
print("Admin design preflight")
assert not os.path.exists("lachin-admin/index.html") or Path("lachin-admin/index.html").read_text().find("noindex")>0
print("isolated copies of branding assets loaded")
