import os
import requests
import pandas as pd
from datetime import datetime
import joblib
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error

from app.database import engine, Base, SessionLocal
from app.models import WeatherData

# 1. Init Database
Base.metadata.create_all(bind=engine)

def fetch_historical_data():
    print("Fetching historical weather and solar data from Open-Meteo...")
    # Get 1 year of data for a specific location (e.g., Delhi, India)
    url = (
        "https://archive-api.open-meteo.com/v1/archive?"
        "latitude=28.6139&longitude=77.2090&"
        "start_date=2023-01-01&end_date=2023-12-31&"
        "hourly=temperature_2m,relative_humidity_2m,cloud_cover,precipitation,shortwave_radiation&"
        "timezone=Asia%2FKolkata"
    )
    
    response = requests.get(url)
    if response.status_code != 200:
        raise Exception(f"Failed to fetch data: {response.text}")
        
    data = response.json()
    hourly = data['hourly']
    
    df = pd.DataFrame({
        'timestamp': pd.to_datetime(hourly['time']),
        'temperature': hourly['temperature_2m'],
        'humidity': hourly['relative_humidity_2m'],
        'cloud_cover': hourly['cloud_cover'],
        'precipitation': hourly['precipitation'],
        'solar_intensity': hourly['shortwave_radiation']
    })
    
    # Drop rows with NaN if any
    df = df.dropna()
    print(f"Data fetched! Shape: {df.shape}")
    return df

def populate_database(df):
    print("Populating local database...")
    db = SessionLocal()
    
    # Clear existing historical data
    db.query(WeatherData).filter(WeatherData.is_forecast == 0).delete()
    
    # We only insert a subset into the DB just for frontend visualization (e.g., last 14 days) to keep DB light
    # But for ML, we keep the whole DataFrame in memory.
    df_visual = df.tail(14 * 24) # Last 14 days (hourly)
    
    records = []
    for _, row in df_visual.iterrows():
        records.append(
            WeatherData(
                timestamp=row['timestamp'],
                temperature=row['temperature'],
                humidity=row['humidity'],
                cloud_cover=row['cloud_cover'],
                precipitation=row['precipitation'],
                solar_intensity_actual=row['solar_intensity'],
                is_forecast=0
            )
        )
    
    db.bulk_save_objects(records)
    db.commit()
    db.close()
    print("Database populated for frontend visualization!")

def train_model(df):
    print("Training Machine Learning Model (RandomForestRegressor)...")
    
    # Feature engineering: Time of day is crucial for solar!
    df['hour'] = df['timestamp'].dt.hour
    df['month'] = df['timestamp'].dt.month
    
    X = df[['temperature', 'humidity', 'cloud_cover', 'precipitation', 'hour', 'month']]
    y = df['solar_intensity']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestRegressor(n_estimators=100, max_depth=15, random_state=42)
    model.fit(X_train, y_train)
    
    preds = model.predict(X_test)
    mse = mean_squared_error(y_test, preds)
    print(f"Model trained! MSE: {mse:.2f}")
    
    # Save the model
    os.makedirs('models', exist_ok=True)
    joblib.dump(model, 'models/solar_model.joblib')
    print("Model saved to models/solar_model.joblib")

if __name__ == "__main__":
    df = fetch_historical_data()
    populate_database(df)
    train_model(df)
    print("Setup Complete! You can now run the backend Server.")
