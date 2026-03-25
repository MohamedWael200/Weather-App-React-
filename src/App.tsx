import Header from "./cpmponents/Header.tsx";
import SearchCity from "./cpmponents/SearchCity.tsx";
import {useEffect, useState} from "react";
import type {CityData} from "./types/cityData.ts";
import WeatherCard from "./cpmponents/WeatherCard.tsx";

function App() {
    const [cities, setCities] = useState<CityData[]>([]);
    const [darkMode, setDarkMode] = useState(false);

    const handleAddCity = (city : CityData) => {
        setCities(prev => [...prev , city]);
    }

    const handleRemoveCity = (id : number) => {
        setCities(prev => prev.filter(city => city.id !== id));
    }

    const touchCities = ( ) => {
        let copyCities = [...cities];
        copyCities = copyCities.map(cities => ({...cities , updatedAt : new Date()}));
        setCities(copyCities);
    }

    useEffect(() => {
        const interval = setInterval(() => {
            touchCities();
        } , 5000);
        return () => clearInterval(interval);
    }, [cities]);

    const toggleDarkMode = () => setDarkMode(prev => !prev);

    return (
        <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <div className="flex flex-col gap-4 px-8 py-6">
                <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
                <SearchCity handleAddCity={handleAddCity} darkMode={darkMode} />
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
                    {cities.map((city) => (
                        <WeatherCard city={city} key={city.id} handleRemoveCity={handleRemoveCity} darkMode={darkMode} />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default App