// ==========================================
// SOLAR LIGHT INTENSITY DATABASE
// ==========================================
// This file acts as the primary data source for the frontend,
// replacing the need for a Python backend. It stores both 
// the historical training data and the AI-generated forecast predictions.

export const historicalDatabase = [
    { timestamp: "2023-10-01T08:00", temperature: 22.1, humidity: 45, cloud_cover: 10, precipitation: 0, solar_intensity_actual: 450 },
    { timestamp: "2023-10-01T09:00", temperature: 24.5, humidity: 42, cloud_cover: 5, precipitation: 0, solar_intensity_actual: 620 },
    { timestamp: "2023-10-01T10:00", temperature: 26.2, humidity: 38, cloud_cover: 0, precipitation: 0, solar_intensity_actual: 780 },
    { timestamp: "2023-10-01T11:00", temperature: 28.0, humidity: 35, cloud_cover: 15, precipitation: 0, solar_intensity_actual: 850 },
    { timestamp: "2023-10-01T12:00", temperature: 30.1, humidity: 30, cloud_cover: 20, precipitation: 0, solar_intensity_actual: 900 },
    { timestamp: "2023-10-01T13:00", temperature: 31.5, humidity: 28, cloud_cover: 10, precipitation: 0, solar_intensity_actual: 880 },
    { timestamp: "2023-10-01T14:00", temperature: 31.0, humidity: 29, cloud_cover: 30, precipitation: 0, solar_intensity_actual: 750 },
    { timestamp: "2023-10-01T15:00", temperature: 29.5, humidity: 35, cloud_cover: 40, precipitation: 0, solar_intensity_actual: 550 },
    { timestamp: "2023-10-01T16:00", temperature: 27.2, humidity: 40, cloud_cover: 20, precipitation: 0, solar_intensity_actual: 320 },
    { timestamp: "2023-10-01T17:00", temperature: 25.0, humidity: 45, cloud_cover: 5, precipitation: 0, solar_intensity_actual: 150 },
    { timestamp: "2023-10-01T18:00", temperature: 23.5, humidity: 50, cloud_cover: 0, precipitation: 0, solar_intensity_actual: 40 },

    { timestamp: "2023-10-02T08:00", temperature: 21.0, humidity: 50, cloud_cover: 80, precipitation: 0, solar_intensity_actual: 200 },
    { timestamp: "2023-10-02T09:00", temperature: 22.5, humidity: 48, cloud_cover: 85, precipitation: 1, solar_intensity_actual: 280 },
    { timestamp: "2023-10-02T10:00", temperature: 23.0, humidity: 55, cloud_cover: 90, precipitation: 2, solar_intensity_actual: 310 },
    { timestamp: "2023-10-02T11:00", temperature: 24.1, humidity: 60, cloud_cover: 95, precipitation: 5, solar_intensity_actual: 330 },
    { timestamp: "2023-10-02T12:00", temperature: 24.5, humidity: 65, cloud_cover: 100, precipitation: 8, solar_intensity_actual: 290 },
    { timestamp: "2023-10-02T13:00", temperature: 25.0, humidity: 62, cloud_cover: 90, precipitation: 3, solar_intensity_actual: 400 },
    { timestamp: "2023-10-02T14:00", temperature: 26.2, humidity: 55, cloud_cover: 70, precipitation: 0, solar_intensity_actual: 550 },
    { timestamp: "2023-10-02T15:00", temperature: 26.0, humidity: 50, cloud_cover: 40, precipitation: 0, solar_intensity_actual: 620 },
    { timestamp: "2023-10-02T16:00", temperature: 24.5, humidity: 45, cloud_cover: 20, precipitation: 0, solar_intensity_actual: 410 },
    { timestamp: "2023-10-02T17:00", temperature: 22.8, humidity: 55, cloud_cover: 10, precipitation: 0, solar_intensity_actual: 200 },
    { timestamp: "2023-10-02T18:00", temperature: 21.5, humidity: 60, cloud_cover: 5, precipitation: 0, solar_intensity_actual: 50 }
];

export const aiForecastDatabase = [
    { timestamp: "2023-10-03T08:00", temperature: 23.0, humidity: 40, cloud_cover: 0, precipitation: 0, solar_intensity_predicted: 470 },
    { timestamp: "2023-10-03T09:00", temperature: 25.5, humidity: 38, cloud_cover: 0, precipitation: 0, solar_intensity_predicted: 640 },
    { timestamp: "2023-10-03T10:00", temperature: 27.8, humidity: 35, cloud_cover: 5, precipitation: 0, solar_intensity_predicted: 800 },
    { timestamp: "2023-10-03T11:00", temperature: 29.5, humidity: 32, cloud_cover: 10, precipitation: 0, solar_intensity_predicted: 870 },
    { timestamp: "2023-10-03T12:00", temperature: 31.0, humidity: 28, cloud_cover: 15, precipitation: 0, solar_intensity_predicted: 930 },
    { timestamp: "2023-10-03T13:00", temperature: 32.5, humidity: 25, cloud_cover: 20, precipitation: 0, solar_intensity_predicted: 890 },
    { timestamp: "2023-10-03T14:00", temperature: 32.0, humidity: 26, cloud_cover: 35, precipitation: 0, solar_intensity_predicted: 760 },
    { timestamp: "2023-10-03T15:00", temperature: 30.5, humidity: 30, cloud_cover: 50, precipitation: 0, solar_intensity_predicted: 520 },
    { timestamp: "2023-10-03T16:00", temperature: 28.2, humidity: 35, cloud_cover: 30, precipitation: 0, solar_intensity_predicted: 350 },
    { timestamp: "2023-10-03T17:00", temperature: 26.0, humidity: 40, cloud_cover: 15, precipitation: 0, solar_intensity_predicted: 180 },
    { timestamp: "2023-10-03T18:00", temperature: 24.5, humidity: 45, cloud_cover: 5, precipitation: 0, solar_intensity_predicted: 60 }
];
