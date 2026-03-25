type Props = {
    darkMode: boolean;
    toggleDarkMode: () => void;
}

function Header({ darkMode, toggleDarkMode }: Props) {
    return (
        <header className={`flex justify-between items-center px-6 py-4 rounded-2xl mb-6 shadow-md transition-all duration-300 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-800'}`}>
            <div className="flex items-center gap-3">
                <div className={`text-3xl rounded-2xl p-2 shadow-inner ${darkMode ? 'bg-blue-900' : 'bg-blue-100'}`}>
                    🌤️
                </div>
                <div>
                    <h1 className="text-xl font-extrabold tracking-tight">Weather Dashboard</h1>
                    <p className={`text-xs font-medium mt-0.5 ${darkMode ? 'text-blue-300' : 'text-blue-500'}`}>
                        Real-time updates every 15 seconds
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-3">
                {/* Live Badge */}
                <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${darkMode ? 'bg-red-900/40 text-red-400' : 'bg-red-50 text-red-500'} border ${darkMode ? 'border-red-800' : 'border-red-200'}`}>
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block"></span>
                    LIVE
                </div>

                {/* Dark Mode Toggle */}
                <button
                    onClick={toggleDarkMode}
                    className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none shadow-inner ${darkMode ? 'bg-blue-600' : 'bg-gray-200'}`}
                    aria-label="Toggle dark mode"
                >
                    <span className={`absolute top-1 w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 flex items-center justify-center text-xs ${darkMode ? 'translate-x-7 bg-gray-900' : 'translate-x-1 bg-white'}`}>
                        {darkMode ? '🌙' : '☀️'}
                    </span>
                </button>
            </div>
        </header>
    );
}

export default Header;