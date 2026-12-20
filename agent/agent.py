import time
import psutil
import requests

SERVER = "http://192.168.100.9:3000/api/stats"

while True:
    stats = {
        "cpu": psutil.cpu_percent(interval=1),
        "ram": psutil.virtual_memory().percent,
    }
    try:
        requests.post(SERVER, json=stats, timeout=3)
        print("sent", stats)
    except requests.RequestException as e:
        print("failed:", e)
    time.sleep(2)