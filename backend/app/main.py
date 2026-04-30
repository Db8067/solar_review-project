from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
import joblib
import pandas as pd
import requests

from app.database import engine, Base, get_db
from app.models import WeatherData
from app.schemas import PredictionRequest, WeatherDataSchema

# Initialize DB
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Solar Light Intensity Predictor")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load the trained model
try:
    model = joblib.load('models/solar_model.joblib')
except:
    model = None

@app.get("/")
def home():
    return {"message": "Solar Predictor Backend API Active"}

@app.get("/api/historical", response_model=list[WeatherDataSchema])
def get_historical_data(db: Session = Depends(get_db)):
    """Returns the past weather and actual solar intensity"""
    records = db.query(WeatherData).filter(WeatherData.is_forecast == 0).order_by(WeatherData.timestamp).all()
    return records

@app.get("/api/predict")
def generate_and_save_prediction(db: Session = Depends(get_db)):
    """
    Fetches the weather forecast for the next 3 days, predicts solar intensity,
    and returns it. It also saves it to the DB so the frontend can query it.
    """
    if not model:
        raise HTTPException(status_code=500, detail="ML Model not trained yet.")
        
    # We'll fetch 3 days forecast for Delhi
    url = (
        "https://api.open-meteo.com/v1/forecast?"
        "latitude=28.6139&longitude=77.2090&"
        "hourly=temperature_2m,relative_humidity_2m,cloud_cover,precipitation&"
        "timezone=Asia%2FKolkata&forecast_days=3"
    )
    
    resp = requests.get(url)
    if resp.status_code != 200:
        raise HTTPException(status_code=500, detail="Could not fetch weather forecast")
        
    data = resp.json()['hourly']
    df = pd.DataFrame({
        'timestamp': pd.to_datetime(data['time']),
        'temperature': data['temperature_2m'],
        'humidity': data['relative_humidity_2m'],
        'cloud_cover': data['cloud_cover'],
        'precipitation': data['precipitation']
    })
    
    df['hour'] = df['timestamp'].dt.hour
    df['month'] = df['timestamp'].dt.month
    
    # Predict
    X = df[['temperature', 'humidity', 'cloud_cover', 'precipitation', 'hour', 'month']]
    predictions = model.predict(X)
    df['solar_predicted'] = predictions
    
    # Clear old forecasts from DB
    db.query(WeatherData).filter(WeatherData.is_forecast == 1).delete()
    
    records = []
    response_data = []
    for _, row in df.iterrows():
        # Ensure predictions are >= 0
        pred_val = max(0, float(row['solar_predicted']))
        record = WeatherData(
            timestamp=row['timestamp'],
            temperature=row['temperature'],
            humidity=row['humidity'],
            cloud_cover=row['cloud_cover'],
            precipitation=row['precipitation'],
            solar_intensity_predicted=pred_val,
            is_forecast=1
        )
        records.append(record)
        response_data.append({
            "timestamp": row['timestamp'].isoformat(),
            "temperature": row['temperature'],
            "humidity": row['humidity'],
            "cloud_cover": row['cloud_cover'],
            "precipitation": row['precipitation'],
            "solar_intensity_predicted": pred_val
        })
        
    db.bulk_save_objects(records)
    db.commit()
    
    return {"message": "Forecast generated successfully", "data": response_data}

@app.get("/api/forecast", response_model=list[WeatherDataSchema])
def get_forecast_data(db: Session = Depends(get_db)):
    """Returns the forecasted weather and predicted solar intensity"""
    records = db.query(WeatherData).filter(WeatherData.is_forecast == 1).order_by(WeatherData.timestamp).all()
    return records
