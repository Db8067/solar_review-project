from sqlalchemy import Column, Integer, Float, String, DateTime
from .database import Base
import datetime

class WeatherData(Base):
    __tablename__ = "weather_data"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow, index=True)
    temperature = Column(Float)
    humidity = Column(Float)
    cloud_cover = Column(Float)
    precipitation = Column(Float)
    solar_intensity_actual = Column(Float, nullable=True) # Actual for historical data
    solar_intensity_predicted = Column(Float, nullable=True) # Predicted by our ML model
    is_forecast = Column(Integer, default=0) # 0 for historical, 1 for future predicted
