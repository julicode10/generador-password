import React from 'react'

function colorForLevel(level) {
    switch (level) {
        case 'weak': return 'bg-red-500'
        case 'medium': return 'bg-yellow-500'
        case 'strong': return 'bg-green-500'
        case 'very-strong': return 'bg-emerald-600'
        default: return 'bg-gray-500'
    }
}

export default function StrengthMeter({ strength }) {
    const pct = strength.score
    const color = colorForLevel(strength.level)
    return (
        <div>
            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                <div className={`${color} h-4 rounded-full transition-all duration-300`} style={{ width: `${pct}%` }} />
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-300">
                <span>Fortaleza: {strength.level}</span>
                <span>{strength.score}/100</span>
            </div>
        </div>
    )
}
