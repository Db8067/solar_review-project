from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class WeatherDataSchema(BaseModel):
    id: int
    timestamp: datetime
    temperature: float
    humidity: float
    cloud_cover: float
    precipitation: float
    solar_intensity_actual: Optional[float] = None
    solar_intensity_predicted: Optional[float] = None
    is_forecast: int

    class Config:
        orm_mode = True

class PredictionRequest(BaseModel):
    timestamp: datetime
    temperature: float
    humidity: float
    cloud_cover: float
    precipitation: float
