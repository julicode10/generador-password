import React from 'react'

export default function GenerateButton({ onGenerate }) {
    return (
        <button
            onClick={onGenerate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
            🔄 Generar Nueva Contraseña
        </button>
    )
}
