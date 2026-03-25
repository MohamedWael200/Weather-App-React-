import type { CityData } from "../types/cityData.ts";
import type { WeatherApiResponse } from "../types/weatherData.ts";
import { useEffect, useState } from "react";
import { getWeatherCodeDescription } from "../utilts/getWeatherCodeDescription.ts";
import { getWeatherCodeIcon } from "../utilts/getWeatherCodeIcon.ts";

type Props = {
    city: CityData;
    handleRemoveCity: (id: number) => void;
    darkMode: boolean;
}

function WeatherCard({ city, handleRemoveCity, darkMode }: Props) {
    const [weather, setWeather] = useState<WeatherApiResponse | null>(null);

    const fetchWeather = async () => {
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`);
        const data: WeatherApiResponse = await response.json();
        setWeather(data);
    };

    useEffect(() => {
        fetchWeather();
    }, [city]);

    const temp = Math.round(weather?.current_weather.temperature ?? 0);
    const wind = Math.round(weather?.current_weather.windspeed ?? 0);
    const tempUnit = weather?.current_weather_units.temperature ?? "°C";
    const windUnit = weather?.current_weather_units.windspeed ?? "km/h";
    const code = weather?.current_weather.weathercode ?? 0;

    return (
        <div className={`relative rounded-2xl p-5 shadow-lg transition-all duration-300 overflow-hidden group ${
            darkMode
                ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 text-white'
                : 'bg-gradient-to-br from-white to-blue-50 border border-blue-100 text-gray-800'
        }`}>

            {/* Top Row: City + Delete */}
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h2 className="text-lg font-extrabold tracking-tight">{city.name}</h2>
                    <p className={`text-xs font-medium ${darkMode ? 'text-blue-300' : 'text-blue-400'}`}>{city.country}</p>
                </div>
                <button
                    onClick={() => handleRemoveCity(city.id)}
                    className={`p-1.5 rounded-lg text-sm transition-all duration-150 opacity-60 hover:opacity-100 ${
                        darkMode ? 'hover:bg-red-900/40' : 'hover:bg-red-50'
                    }`}
                    title="Remove city"
                >
                    🗑️
                </button>
            </div>

            {/* Weather Icon + Temp */}
            <div className="flex items-end gap-3 mb-4">
                <span className="text-5xl leading-none">{getWeatherCodeIcon(code)}</span>
                <div>
                    <p className="text-4xl font-black tracking-tighter">
                        {temp}<span className={`text-xl font-semibold ml-1 ${darkMode ? 'text-blue-300' : 'text-blue-400'}`}>{tempUnit}</span>
                    </p>
                    <p className={`text-xs font-medium mt-0.5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {getWeatherCodeDescription(code)}
                    </p>
                </div>
            </div>

            {/* Wind + Updated */}
            <div className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                darkMode ? 'bg-gray-700/50' : 'bg-white/70'
            }`}>
                <div className="flex items-center gap-1.5 font-semibold">
                    <span>💨</span>
                    <span>{wind} {windUnit}</span>
                </div>
                <div className={`${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    {city.updatedAt.toLocaleTimeString()}
                </div>
            </div>
        </div>
    );
}

export default WeatherCard;