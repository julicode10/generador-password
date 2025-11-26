import React from 'react'

export default function Header() {
    return (
        <header className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold">🔐 Generador de Contraseñas Seguras</h1>
            <span className="hidden sm:inline text-sm text-gray-400">Protege tus cuentas con contraseñas fuertes</span>
        </header>
    )
}
