import { useRef, useState } from "react";
import * as React from "react";
import type { CityData, CityDataApiResponse } from "../types/cityData.ts";

type Props = {
    handleAddCity: (city: CityData) => void;
    darkMode: boolean;
}

function SearchCity({ handleAddCity, darkMode }: Props) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<CityData[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newQuery = e.target.value;
        setQuery(newQuery);
        if (newQuery.length < 3) {
            setResults([]);
            return;
        }

        const fetchCity = async () => {
            const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${newQuery}`);
            const data: CityDataApiResponse = await response.json();
            setResults(data.results ?? []);
        };
        fetchCity();
    };

    const handleAddCityClick = (city: CityData) => {
        handleAddCity({ ...city, updatedAt: new Date() });
        setResults([]);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    return (
        <div className="relative mb-6">
            <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none">🔍</span>
                <input
                    ref={inputRef}
                    onChange={handleSearch}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border-2 text-sm font-medium outline-none transition-all duration-200 ${
                        darkMode
                            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                            : 'bg-white border-gray-200 text-gray-800 placeholder-gray-400 focus:border-blue-400'
                    } shadow-sm`}
                    type="text"
                    placeholder="Search for a city..."
                />
            </div>

            {results.length > 0 && (
                <div className={`absolute z-10 w-full mt-2 rounded-xl border shadow-xl overflow-hidden ${
                    darkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'
                }`}>
                    {results.map((result) => (
                        <div
                            key={result.id}
                            onClick={() => handleAddCityClick(result)}
                            className={`flex items-center gap-2 px-4 py-3 cursor-pointer transition-colors duration-150 text-sm ${
                                darkMode
                                    ? 'hover:bg-gray-700 text-gray-100 border-b border-gray-700'
                                    : 'hover:bg-blue-50 text-gray-700 border-b border-gray-100'
                            } last:border-0`}
                        >
                            <span>📍</span>
                            <span className="font-semibold">{result.name}</span>
                            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-400'}`}>{result.country}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SearchCity;