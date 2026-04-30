import React, { useState, useEffect } from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Area,
    AreaChart
} from 'recharts';

const SolarChart = ({ historicalData, forecastData }) => {
    // Combine historical and forecast data for a continuous timeline
    const combinedData = [];

    // Format history
    historicalData.forEach(item => {
        combinedData.push({
            time: new Date(item.timestamp).toLocaleString('en-US', { day: 'numeric', month: 'short', hour: '2-digit' }),
            timestamp: new Date(item.timestamp).getTime(),
            historical_solar: item.solar_intensity_actual,
            predicted_solar: null,
            temperature: item.temperature,
            cloud_cover: item.cloud_cover
        });
    });

    // Format forecast
    forecastData.forEach(item => {
        // If there is an overlap in time, we could merge, but here they are sequentially added
        combinedData.push({
            time: new Date(item.timestamp).toLocaleString('en-US', { day: 'numeric', month: 'short', hour: '2-digit' }),
            timestamp: new Date(item.timestamp).getTime(),
            historical_solar: null,
            predicted_solar: item.solar_intensity_predicted,
            temperature: item.temperature,
            cloud_cover: item.cloud_cover
        });
    });

    // Sort by time just in case
    combinedData.sort((a, b) => a.timestamp - b.timestamp);

    const formatTooltip = (value, name, props) => {
        if (name === 'historical_solar' || name === 'predicted_solar') {
            return [`${Math.round(value)} W/m²`, name === 'historical_solar' ? 'Historical Solar' : 'Predicted Solar'];
        }
        return [value, name];
    };

    return (
        <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={combinedData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                    <defs>
                        <linearGradient id="colorHistory" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="#fbbf24" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis
                        dataKey="time"
                        stroke="#94a3b8"
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        tickMargin={10}
                        minTickGap={30}
                    />
                    <YAxis
                        stroke="#94a3b8"
                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                        label={{ value: 'Solar Intensity (W/m²)', angle: -90, position: 'insideLeft', fill: '#94a3b8', dy: 70 }}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                        formatter={formatTooltip}
                        labelStyle={{ color: '#94a3b8', marginBottom: '8px' }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Area
                        type="monotone"
                        dataKey="historical_solar"
                        name="Historical Data"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorHistory)"
                        connectNulls={true}
                    />
                    <Area
                        type="monotone"
                        dataKey="predicted_solar"
                        name="AI Prediction (Future)"
                        stroke="#fbbf24"
                        strokeWidth={3}
                        strokeDasharray="5 5"
                        fillOpacity={1}
                        fill="url(#colorPredicted)"
                        connectNulls={true}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SolarChart;
