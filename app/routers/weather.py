import httpx

from fastapi import APIRouter, Depends, HTTPException

from app.auth import verify_api_key

router = APIRouter(
    prefix="/weather",
    tags=["Weather"],
    dependencies=[Depends(verify_api_key)]
)


@router.get("/")
async def get_weather():
    url = "https://api.open-meteo.com/v1/forecast"

    params = {
        "latitude": 49.8397,
        "longitude": 24.0297,
        "current": "temperature_2m,relative_humidity_2m,wind_speed_10m",
        "timezone": "Europe/Kyiv"
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                url,
                params=params,
                timeout=10
            )
            response.raise_for_status()

        data = response.json()

        return {
            "city": "Lviv",
            "temperature": data["current"]["temperature_2m"],
            "humidity": data["current"]["relative_humidity_2m"],
            "wind_speed": data["current"]["wind_speed_10m"]
        }

    except (httpx.HTTPError, KeyError):
        raise HTTPException(
            status_code=502,
            detail="Weather service is unavailable"
        )