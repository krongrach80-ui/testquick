# -*- coding: utf-8 -*-
"""
Donald Trump Biography & Empire Portal - Python Backend Service
Main Python Script providing REST API endpoints for React Frontend.
"""

import sys
import json
import random
import hashlib
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

# Import Trump data
try:
    from data import TRUMP_DATA
except ImportError:
    from backend.data import TRUMP_DATA

PORT = 5000

# ────────────────────────────────────────────────────────────────
# Authorized Users (username -> hashed password SHA-256)
# Passwords: admin/trump2024, donald/makeamerica, ivanka/trump47th, viewer/letmein
# ────────────────────────────────────────────────────────────────
def _sha256(s):
    return hashlib.sha256(s.encode()).hexdigest()

USERS = {
    "admin":   _sha256("trump2024"),
    "donald":  _sha256("makeamerica"),
    "ivanka":  _sha256("trump47th"),
    "viewer":  _sha256("letmein"),
}

# User display info (role, display name)
USER_INFO = {
    "admin":   {"displayName": "Administrator",       "role": "Admin",         "badge": "⭐"},
    "donald":  {"displayName": "Donald J. Trump",     "role": "President",     "badge": "🇺🇸"},
    "ivanka":  {"displayName": "Ivanka Trump",        "role": "Executive VP",  "badge": "💼"},
    "viewer":  {"displayName": "Special Visitor",     "role": "Guest Viewer",  "badge": "👁️"},
}

class TrumpAPIHandler(BaseHTTPRequestHandler):
    def _send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')

    def do_OPTIONS(self):
        self.send_response(200)
        self._send_cors_headers()
        self.end_headers()

    def _send_json(self, data, status=200):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self._send_cors_headers()
        self.end_headers()
        response_bytes = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.wfile.write(response_bytes)

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip('/')

        if path == "" or path == "/api" or path == "/api/health":
            self._send_json({
                "status": "online",
                "service": "Donald Trump Biography & Empire Python API Service",
                "version": "2.1.0",
                "port": PORT,
                "endpoints": [
                    "/api/all",
                    "/api/profile",
                    "/api/personality",
                    "/api/destinations",
                    "/api/timeline",
                    "/api/quotes",
                    "/api/quote/random",
                    "/api/simulator",
                    "/api/login (POST)"
                ]
            })
        elif path == "/api/all":
            self._send_json(TRUMP_DATA)
        elif path == "/api/profile":
            self._send_json(TRUMP_DATA["profile"])
        elif path == "/api/personality":
            self._send_json(TRUMP_DATA["personality_and_traits"])
        elif path == "/api/destinations":
            self._send_json(TRUMP_DATA["destinations"])
        elif path == "/api/timeline":
            self._send_json(TRUMP_DATA["timeline"])
        elif path == "/api/quotes":
            self._send_json(TRUMP_DATA["quotes"])
        elif path == "/api/quote/random":
            rand_quote = random.choice(TRUMP_DATA["quotes"])
            self._send_json(rand_quote)
        elif path == "/api/simulator":
            self._send_json(TRUMP_DATA["deal_simulator"])
        else:
            self._send_json({"error": "Endpoint not found", "path": path}, status=404)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path.rstrip('/')

        content_len = int(self.headers.get('Content-Length', 0))
        post_body = self.rfile.read(content_len) if content_len > 0 else b'{}'
        
        try:
            payload = json.loads(post_body.decode('utf-8'))
        except Exception:
            payload = {}

        # ─── LOGIN ENDPOINT ────────────────────────────────────────────
        if path == "/api/login":
            username = payload.get("username", "").strip().lower()
            password = payload.get("password", "")

            if not username or not password:
                self._send_json({"success": False, "error": "กรุณากรอก Username และ Password"}, status=400)
                return

            hashed = _sha256(password)
            if username in USERS and USERS[username] == hashed:
                info = USER_INFO.get(username, {"displayName": username, "role": "User", "badge": "👤"})
                self._send_json({
                    "success": True,
                    "username": username,
                    "displayName": info["displayName"],
                    "role": info["role"],
                    "badge": info["badge"],
                    "token": f"trump-session-{_sha256(username + 'salt2026')[:16]}"
                })
            else:
                self._send_json({
                    "success": False,
                    "error": "Username หรือ Password ไม่ถูกต้อง กรุณาลองใหม่"
                }, status=401)

        elif path == "/api/search":
            query = payload.get("query", "").lower()
            results = []
            if query:
                # Search timeline
                for t in TRUMP_DATA["timeline"]:
                    if query in t["title"].lower() or query in t["desc"].lower() or query in t["title_th"] or query in t["desc_th"]:
                        results.append({"type": "timeline", "item": t})
                # Search quotes
                for q in TRUMP_DATA["quotes"]:
                    if query in q["quote"].lower() or query in q["quote_th"]:
                        results.append({"type": "quote", "item": q})
                # Search destinations
                for d in TRUMP_DATA["destinations"]:
                    if query in d["name"].lower() or query in d["name_th"] or query in d["desc"].lower() or query in d["desc_th"]:
                        results.append({"type": "destination", "item": d})
            self._send_json({"query": query, "count": len(results), "results": results})

        elif path == "/api/ask-trump":
            question = payload.get("question", "").strip()
            lang = payload.get("lang", "th")
            # Trump persona response generator
            answers_th = [
                f"แน่นอนที่สุด! เรื่องนี้ผมบอกคุณได้เลยว่าเราทำได้ยิ่งใหญ่ที่สุด ไม่มีใครทำได้ดีกว่านี้อีกแล้ว เชื่อผมสิ!",
                f"นี่คือดีลที่ยอดเยี่ยมมาก หลักการคือคิดให้ใหญ่เข้าไว้ อย่าคิดเล็กคิดน้อย ลุยให้เต็มร้อย!",
                f"เรากำลังสร้างประวัติศาสตร์ ความสำเร็จอยู่ที่ความไม่ยอมแพ้ สู้ สู้ สู้!",
                f"นั่นเป็นคำถามที่ยอดเยี่ยมมาก ทุกอย่างเกี่ยวกับความแข็งแกร่งและความมุ่งมั่นที่ไม่เคยถอยหลัง!"
            ]
            answers_en = [
                f"Believe me, nobody understands this better than I do. We are going to make it truly tremendous!",
                f"That's all about The Art of the Deal! If you're going to think anyway, you might as well think BIG!",
                f"Never give up, never back down. We fight, fight, fight and we win!",
                f"A fantastic question. It's about winning from strength and having the ultimate leverage!"
            ]
            reply = random.choice(answers_th if lang == "th" else answers_en)
            self._send_json({"question": question, "answer": reply, "author": "Donald J. Trump Persona API"})
        else:
            self._send_json({"error": "Unknown POST endpoint"}, status=404)

    def log_message(self, format, *args):
        # Clean logging
        sys.stderr.write(f"[Trump Python API] {self.address_string()} - {format % args}\n")

def run_server():
    server_address = ('127.0.0.1', PORT)
    httpd = HTTPServer(server_address, TrumpAPIHandler)
    print(f"============================================================")
    print(f" Donald Trump Biography & Empire Python API Service Running ")
    print(f" http://127.0.0.1:{PORT}")
    print(f" Endpoints: /api/all, /api/login, /api/profile, etc.")
    print(f" Users: admin/trump2024, donald/makeamerica, ivanka/trump47th, viewer/letmein")
    print(f"============================================================")
    httpd.serve_forever()

if __name__ == '__main__':
    run_server()
