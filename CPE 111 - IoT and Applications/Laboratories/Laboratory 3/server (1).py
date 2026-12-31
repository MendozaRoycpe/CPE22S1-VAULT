"""
Receives temperature readings from the ESP32, analyzes them, and prints
the value and alert text in the terminal.

Run:  python server.py
Uses only the Python standard library (no pip install needed).
"""
import json
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer

HOST, PORT = "0.0.0.0", 5000


def classify(temp_c: float) -> str:
    """Return the alert text for a body temperature in degrees Celsius.

    The reading is rounded to 1 decimal place first so that values such as
    36.95 or 37.96 do not fall into the gaps between the ranges.
    """
    t = round(temp_c, 1)
    if t < 37.0:                      # below 36.9 / 36.9 and under
        return "LOW BODY TEMPERATURE"
    elif t < 38.0:                    # 37.0 to 37.9
        return "NORMAL BODY TEMPERATURE"
    else:                             # 38.0 and above
        return "HIGH FEVER BODY TEMPERATURE"


class Handler(BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/temperature":
            self.send_error(404)
            return
        try:
            length = int(self.headers.get("Content-Length", 0))
            data = json.loads(self.rfile.read(length))
            temp = float(data["temperature"])
        except (ValueError, KeyError, json.JSONDecodeError):
            self.send_error(400, "Bad data")
            return

        alert = classify(temp)
        now = datetime.now().strftime("%H:%M:%S")
        print(f"[{now}] Temperature: {temp:.1f} °C  ->  {alert}")

        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps({"status": "ok", "alert": alert}).encode())

    def log_message(self, *args):  # silence default request logging
        pass


if __name__ == "__main__":
    print(f"Listening on port {PORT}... waiting for ESP32 data (Ctrl+C to stop)")
    try:
        HTTPServer((HOST, PORT), Handler).serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
