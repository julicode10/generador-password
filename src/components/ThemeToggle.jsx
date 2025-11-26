import React from 'react'

export default function ThemeToggle({ darkMode, setDarkMode }) {
    return (
        <button
            aria-label="Toggle theme"
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-900 px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2"
        >
            {darkMode ? '🌙 Dark' : '☀️ Light'}
        </button>
    )
}
