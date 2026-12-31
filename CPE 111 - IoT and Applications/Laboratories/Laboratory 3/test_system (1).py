"""
Software tests (no hardware needed).
1) Unit test of the threshold logic.
2) Network test: sends fake readings to server.py exactly like the ESP32 does.
Start server.py in another terminal first for test 2.
"""
import json
import urllib.request
from server import classify

CASES = [
    (35.0, "LOW BODY TEMPERATURE"),
    (36.8, "LOW BODY TEMPERATURE"),
        (36.9, "LOW BODY TEMPERATURE"),
        (37.0, "NORMAL BODY TEMPERATURE"),
    (37.5, "NORMAL BODY TEMPERATURE"),
    (37.9, "NORMAL BODY TEMPERATURE"),
    (38.0, "HIGH FEVER BODY TEMPERATURE"),
    (39.4, "HIGH FEVER BODY TEMPERATURE"),
]

print("--- Test 1: threshold logic ---")
for temp, expected in CASES:
    got = classify(temp)
    print(f"{temp:5.1f} C  expected={expected:28} got={got:28} {'PASS' if got == expected else 'FAIL'}")

print("\n--- Test 2: network (HTTP POST to localhost:5000) ---")
for temp, expected in CASES:
    req = urllib.request.Request(
        "http://127.0.0.1:5000/temperature",
        data=json.dumps({"device": "test", "temperature": temp}).encode(),
        headers={"Content-Type": "application/json"},
    )
    reply = json.loads(urllib.request.urlopen(req).read())
    print(f"sent {temp:5.1f} C -> server replied: {reply['alert']:28} {'PASS' if reply['alert'] == expected else 'FAIL'}")
