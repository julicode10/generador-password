import React from 'react'

function LengthSlider({ length, setLength }) {
    return (
        <div>
            <label htmlFor="length" className="block text-sm font-medium text-gray-300">Longitud: <span className="font-semibold">{length}</span></label>
            <input
                id="length"
                type="range"
                min="4"
                max="50"
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
        </div>
    )
}

function CharacterOptions({ config, setConfig }) {
    const onToggle = (key) => setConfig(prev => ({ ...prev, [key]: !prev[key] }))

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center">
                <input id="uppercase" type="checkbox" checked={config.includeUppercase} onChange={() => onToggle('includeUppercase')} className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-2" />
                <span className="ml-3 text-gray-300">Mayúsculas (A-Z)</span>
            </label>

            <label className="flex items-center">
                <input id="lowercase" type="checkbox" checked={config.includeLowercase} onChange={() => onToggle('includeLowercase')} className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-2" />
                <span className="ml-3 text-gray-300">Minúsculas (a-z)</span>
            </label>

            <label className="flex items-center">
                <input id="numbers" type="checkbox" checked={config.includeNumbers} onChange={() => onToggle('includeNumbers')} className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-2" />
                <span className="ml-3 text-gray-300">Números (0-9)</span>
            </label>

            <label className="flex items-center">
                <input id="symbols" type="checkbox" checked={config.includeSymbols} onChange={() => onToggle('includeSymbols')} className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-2" />
                <span className="ml-3 text-gray-300">Símbolos (!@#$...)</span>
            </label>

            <label className="flex items-center col-span-1 sm:col-span-2">
                <input id="ambiguous" type="checkbox" checked={config.excludeAmbiguous} onChange={() => onToggle('excludeAmbiguous')} className="w-5 h-5 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-2" />
                <span className="ml-3 text-gray-300">Excluir caracteres ambiguos (0,O,1,l,I)</span>
            </label>
        </div>
    )
}

export default function ConfigurationPanel({ config, setConfig }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-lg space-y-4">
            <LengthSlider length={config.length} setLength={(len) => setConfig(prev => ({ ...prev, length: len }))} />
            <CharacterOptions config={config} setConfig={setConfig} />
        </div>
    )
}
