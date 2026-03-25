export type WeatherApiResponse = {
    latitude: number;
    longitude: number;
    generationtime_ms: number;
    utc_offset_seconds: number;
    timezone: string;
    timezone_abbreviation: string;
    elevation: number;
    current_weather_units: CurrentWeatherUnits;
    current_weather: CurrentWeather;
};

export type CurrentWeatherUnits = {
    time: string;            // "iso8601"
    interval: string;        // "seconds"
    temperature: string;     // "°C"
    windspeed: string;       // "km/h"
    winddirection: string;   // "%"
    is_day: string;          // ""
    weathercode: string;     // "wmo code"
};

export type CurrentWeather = {
    time: string;       // "2026-03-24T17:45"
    interval: number;
    temperature: number;
    windspeed: number;
    winddirection: number;
    is_day: number;
    weathercode: number;
};