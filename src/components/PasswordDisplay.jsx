import React from 'react'

function PasswordText({ password }) {
    return (
        <div className="flex-1 font-mono break-all text-lg sm:text-xl md:text-2xl">{password || <span className="text-gray-500">(aún no generada)</span>}</div>
    )
}

function CopyButton({ onCopy, copied }) {
    return (
        <button
            onClick={onCopy}
            aria-label="Copiar contraseña"
            className={`ml-4 px-4 py-2 rounded-md transition-all duration-200 ${copied ? 'bg-green-500 text-white' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
        >
            {copied ? 'Copiado' : 'Copiar'}
        </button>
    )
}

export default function PasswordDisplay({ password, onCopy, copied }) {
    return (
        <div className="bg-gray-800 dark:bg-gray-800 border-2 border-gray-700 rounded-lg p-4 flex items-center justify-between shadow-lg fade-in transition-all duration-300">
            <PasswordText password={password} />
            <CopyButton onCopy={() => onCopy(password)} copied={copied} />
        </div>
    )
}
