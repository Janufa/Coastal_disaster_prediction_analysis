from datetime import date
from typing import List, Optional

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class PredictionRequest(BaseModel):
    latitude: float
    longitude: float
    floor_level: int
    temperature: float
    sea_level: float
    precipitation: float
    wind_speed: float
    pressure: float
    humidity: float
    weather_description: str
    weather_class: int
    user_email: Optional[str] = None
    user_phone: Optional[str] = None


class PredictionResponse(BaseModel):
    risk_level: str
    risk_score: float
    action: str
    where_to_move: str
    what_to_take: str
    floor_level_factor: str
    date: str
    climate_condition: str
    coastal_status: str
    terminal_output: str


class NewsArticle(BaseModel):
    title: str
    url: str
    source: str
    publishedAt: str
    summary: str


class NewsResponse(BaseModel):
    articles: List[NewsArticle]


app = FastAPI(
    title="Climate Prediction API",
    description="Backend service for climate risk predictions and weather news.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"] ,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", summary="Root endpoint")
def root():
    return {"message": "Climate Prediction API is running."}


@app.get("/api/news", response_model=NewsResponse)
def get_news():
    articles = [
        {
            "title": "Coastal Flood Watches Issued for Eastern Seaboard",
            "url": "https://example.com/coastal-flood-watch",
            "source": "Climate News Network",
            "publishedAt": "2026-06-12",
            "summary": "Authorities warn of heavy rainfall and coastal storm surge along the eastern coast for the next 48 hours.",
        },
        {
            "title": "Emergency Teams Prepare for Tropical Storm Impacts",
            "url": "https://example.com/tropical-storm-prep",
            "source": "Global Weather Daily",
            "publishedAt": "2026-06-11",
            "summary": "Local responders stage equipment and shelters ahead of a strengthening coastal storm system.",
        },
        {
            "title": "Urban Flooding Risk Climbs as Monsoon Season Arrives",
            "url": "https://example.com/monsoon-flood-risk",
            "source": "EnviroWatch",
            "publishedAt": "2026-06-10",
            "summary": "Wet ground and rising rivers are increasing flood risk in metropolitan areas across the region.",
        },
    ]

    return {"articles": articles}


def compute_risk_score(data: PredictionRequest) -> float:
    weather_factor = float(data.weather_class) * 2.0
    precipitation_factor = min(data.precipitation, 300.0) * 0.35
    sea_level_factor = min(data.sea_level, 10.0) * 3.5
    wind_factor = min(data.wind_speed, 200.0) * 0.05
    humidity_factor = max(0.0, min(data.humidity, 100.0)) * 0.08
    pressure_factor = max(0.0, 1013.0 - min(data.pressure, 1100.0)) * 0.03
    floor_factor = max(0.0, data.floor_level * -0.4)

    score = (
        weather_factor
        + precipitation_factor
        + sea_level_factor
        + wind_factor
        + humidity_factor
        + pressure_factor
        + floor_factor
    )

    return round(max(score, 0.0), 2)


def get_risk_level(score: float) -> str:
    if score >= 12.0:
        return "High"
    if score >= 6.5:
        return "Moderate"
    return "Low"


def get_coastal_status(score: float) -> str:
    if score >= 12.0:
        return "High coastal flooding risk"
    if score >= 6.5:
        return "Moderate coastal flooding risk"
    return "Low coastal flooding risk"


def get_action_and_movement(score: float, floor_level: int) -> tuple[str, str, str]:
    if score >= 12.0:
        return (
            "Immediate evacuation advised.",
            "Move to higher ground or to a safe, elevated location away from the coastline.",
            "Emergency kit, documents, water, medicines, and a charged phone.",
        )

    if score >= 6.5:
        if floor_level >= 3:
            return (
                "Stay alert and monitor conditions.",
                "Remain on your current floor but be prepared to evacuate if conditions worsen.",
                "Portable charger, water, and important documents.",
            )

        return (
            "Prepare to relocate if needed.",
            "Move to a safer floor or shelter away from low-lying coastal areas.",
            "Emergency kit, weather updates, and essential supplies.",
        )

    return (
        "Normal conditions. Stay informed.",
        "You may remain where you are while monitoring the forecast.",
        "Keep a small emergency kit handy and follow local advisories.",
    )


@app.post("/api/predict", response_model=PredictionResponse)
def predict(data: PredictionRequest):
    score = compute_risk_score(data)
    risk_level = get_risk_level(score)
    climate_condition = data.weather_description or "Unknown"
    coastal_status = get_coastal_status(score)
    action, where_to_move, what_to_take = get_action_and_movement(score, data.floor_level)

    floor_level_factor = (
        "Higher floors reduce flood risk." if data.floor_level >= 3 else "Lower floors are more vulnerable to flooding."
    )

    terminal_output = (
        "Prediction generated by backend model." if data.user_phone or data.user_email else "Prediction generated by backend model."
    )

    return {
        "risk_level": risk_level,
        "risk_score": score,
        "action": action,
        "where_to_move": where_to_move,
        "what_to_take": what_to_take,
        "floor_level_factor": floor_level_factor,
        "date": date.today().isoformat(),
        "climate_condition": climate_condition,
        "coastal_status": coastal_status,
        "terminal_output": terminal_output,
    }
