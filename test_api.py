import requests
import json

payload = {
    "latitude": 34.05,
    "longitude": -118.24,
    "floor_level": 2,
    "temperature": 25.5,
    "sea_level": 1.2,
    "precipitation": 120.0,
    "wind_speed": 45.0,
    "pressure": 980.0,
    "humidity": 85.0,
    "weather_description": "Heavy Rain",
    "weather_class": 2
}

try:
    response = requests.post("http://127.0.0.1:8002/api/predict", json=payload)
    res_json = response.json()
    print(res_json.get("terminal_output", json.dumps(res_json, indent=2)))
except Exception as e:
    print("Error:", e)

try:
    news_res = requests.get("http://127.0.0.1:8002/api/news")
    print("\nNews Response length:", len(news_res.json().get('articles', [])))
except Exception as e:
    print("Error:", e)
