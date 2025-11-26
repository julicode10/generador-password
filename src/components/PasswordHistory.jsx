import React from 'react'

export default function PasswordHistory({ history = [], onCopy, timeAgo }) {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 shadow-lg">
            <h3 className="text-lg font-semibold mb-2">Historial (últimas {history.length})</h3>
            <ul className="space-y-2">
                {history.map(item => (
                    <li key={item.id} className="flex items-center justify-between bg-gray-900 dark:bg-gray-800 rounded-md p-2">
                        <div className="flex-1">
                            <div className="font-mono text-sm break-all">{item.password}</div>
                            <div className="text-xs text-gray-400">{timeAgo ? timeAgo(item.timestamp) : new Date(item.timestamp).toLocaleString()}</div>
                        </div>
                        <div className="ml-4 flex-shrink-0">
                            <button onClick={() => onCopy(item.password)} className="px-3 py-1 rounded-md bg-gray-700 hover:bg-gray-600 text-white text-sm">Copiar</button>
                        </div>
                    </li>
                ))}
                {history.length === 0 && <li className="text-gray-400">Sin historial aún</li>}
            </ul>
        </div>
    )
}
