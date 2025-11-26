import React, { useEffect, useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import Header from './components/Header'
import PasswordDisplay from './components/PasswordDisplay'
import StrengthMeter from './components/StrengthMeter'
import ConfigurationPanel from './components/ConfigurationPanel'
import GenerateButton from './components/GenerateButton'
import PasswordHistory from './components/PasswordHistory'

// Character sets
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const NUMBERS = '0123456789'
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?'
const AMBIGUOUS = '0O1lI'

// Example initial passwords (10)
const EXAMPLE_PASSWORDS = [
    'hG8!kL2pQ9$z',
    'xT3$mN7wZ1pR',
    'P@55w0rd123!',
    'QwErTy!234',
    'gF7&kL9#rT',
    'Vb6^Yt5*Lm',
    'sA8!pO3qZ0',
    'mN4%kJ2$eR',
    'uY7@tG1#hF',
    'Lk9$Pf6!sQ'
]

// Generate a secure random password using crypto.getRandomValues
export function generatePassword(config) {
    const { length, includeUppercase, includeLowercase, includeNumbers, includeSymbols, excludeAmbiguous } = config

    let pool = ''
    const requiredChars = []

    if (includeUppercase) {
        pool += UPPERCASE
        requiredChars.push(UPPERCASE)
    }
    if (includeLowercase) {
        pool += LOWERCASE
        requiredChars.push(LOWERCASE)
    }
    if (includeNumbers) {
        pool += NUMBERS
        requiredChars.push(NUMBERS)
    }
    if (includeSymbols) {
        pool += SYMBOLS
        requiredChars.push(SYMBOLS)
    }

    if (!pool) {
        return ''
    }

    if (excludeAmbiguous) {
        const re = new RegExp('[' + AMBIGUOUS.split('').map(c => '\\' + c).join('') + ']', 'g')
        pool = pool.replace(re, '')
    }

    // Ensure at least one character from each selected type appears
    const passwordArray = new Array(length)

    // Place required type characters in random positions first
    const typesToEnforce = requiredChars.slice(0, length)
    for (let i = 0; i < typesToEnforce.length; i++) {
        const typeSet = typesToEnforce[i]
        const idx = randomInt(typeSet.length)
        passwordArray[i] = typeSet[idx]
    }

    // Fill the remaining positions
    for (let i = typesToEnforce.length; i < length; i++) {
        const idx = randomInt(pool.length)
        passwordArray[i] = pool[idx]
    }

    // Shuffle to avoid predictable placement
    shuffleArray(passwordArray)

    return passwordArray.join('')
}

// Random integer in [0, max)
function randomInt(max) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const array = new Uint32Array(1)
        crypto.getRandomValues(array)
        return array[0] % max
    }
    // Fallback (less secure)
    return Math.floor(Math.random() * max)
}

function shuffleArray(array) {
    // Fisher-Yates (uses randomInt)
    for (let i = array.length - 1; i > 0; i--) {
        const j = randomInt(i + 1)
            ;[array[i], array[j]] = [array[j], array[i]]
    }
}

// Calculate strength per spec
export function calculateStrength(password, config) {
    const length = Math.min(password.length, 50)

    // Types used
    const typesUsed = [/[A-Z]/.test(password), /[a-z]/.test(password), /[0-9]/.test(password), /[^A-Za-z0-9]/.test(password)]
    const typesCount = typesUsed.filter(Boolean).length

    // Pool size estimate
    let poolSize = 0
    if (config.includeUppercase) poolSize += UPPERCASE.length
    if (config.includeLowercase) poolSize += LOWERCASE.length
    if (config.includeNumbers) poolSize += NUMBERS.length
    if (config.includeSymbols) poolSize += SYMBOLS.length
    if (config.excludeAmbiguous) {
        // subtract ambiguous chars if they were counted
        AMBIGUOUS.split('').forEach((c) => {
            if (UPPERCASE.includes(c) || LOWERCASE.includes(c) || NUMBERS.includes(c) || SYMBOLS.includes(c)) {
                poolSize = Math.max(0, poolSize - 1)
            }
        })
    }

    // Components
    const lengthScore = (length / 50) * 40
    const varietyScore = (typesCount / 4) * 40
    const entropyScore = poolSize > 0 ? (Math.log2(poolSize) * length) / 10 : 0

    // Entropy contribution capped to 20
    const entropyContribution = Math.min(entropyScore, 20)

    let total = lengthScore + varietyScore + entropyContribution
    total = Math.max(0, Math.min(100, Math.round(total)))

    let level = 'weak'
    if (total > 85) level = 'very-strong'
    else if (total > 70) level = 'strong'
    else if (total > 45) level = 'medium'
    else level = 'weak'

    return { score: total, level }
}

// Relative time helper
function timeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000)
    if (diff < 60) return `hace ${diff} seg`
    if (diff < 3600) return `hace ${Math.floor(diff / 60)} min`
    if (diff < 86400) return `hace ${Math.floor(diff / 3600)} h`
    return `hace ${Math.floor(diff / 86400)} d`
}

export default function App() {
    const [config, setConfig] = useState({
        length: 16,
        includeUppercase: true,
        includeLowercase: true,
        includeNumbers: true,
        includeSymbols: true,
        excludeAmbiguous: false,
    })

    const [password, setPassword] = useState('')
    const [strength, setStrength] = useState({ score: 0, level: 'weak' })
    const [copied, setCopied] = useState(false)
    const [history, setHistory] = useState([])
    const [darkMode, setDarkMode] = useState(true)

    // Load history from localStorage or initialize with examples
    useEffect(() => {
        try {
            const raw = localStorage.getItem('pw_history')
            if (raw) setHistory(JSON.parse(raw))
            else {
                const h = EXAMPLE_PASSWORDS.slice(0, 5).map((pw, idx) => ({ id: Date.now() + idx, password: pw, strength: calculateStrength(pw, config), timestamp: Date.now() - idx * 60000 }))
                setHistory(h)
                localStorage.setItem('pw_history', JSON.stringify(h))
            }
        } catch (e) {
            console.warn('No localStorage')
        }
    }, [])

    // Generate initial password
    useEffect(() => {
        handleGenerate()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Regenerate automatically when configuration changes
    useEffect(() => {
        const pw = generatePassword(config)
        setPassword(pw)
        setStrength(calculateStrength(pw, config))
    }, [config])

    function handleGenerate() {
        // Validate at least one option
        if (!config.includeUppercase && !config.includeLowercase && !config.includeNumbers && !config.includeSymbols) {
            alert('Debes activar al menos un tipo de carácter')
            return
        }

        const pw = generatePassword(config)
        const s = calculateStrength(pw, config)
        setPassword(pw)
        setStrength(s)

        const entry = { id: Date.now(), password: pw, strength: s, timestamp: Date.now() }
        const next = [entry, ...history].slice(0, 5)
        setHistory(next)
        try { localStorage.setItem('pw_history', JSON.stringify(next)) } catch (e) { }
    }

    async function handleCopy(text = password) {
        try {
            if (!text) return
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch (err) {
            // Fallback: select and execCommand
            try {
                const textarea = document.createElement('textarea')
                textarea.value = text
                document.body.appendChild(textarea)
                textarea.select()
                document.execCommand('copy')
                document.body.removeChild(textarea)
                setCopied(true)
                setTimeout(() => setCopied(false), 2000)
            } catch (e) {
                alert('No se pudo copiar al portapapeles')
            }
        }
    }

    return (
        <div className={`${darkMode ? 'dark' : ''}`}>
            <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300 p-4">
                <div className="max-w-2xl mx-auto space-y-6">
                    <Header />
                    <div className="flex justify-end">
                        <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
                    </div>

                    <PasswordDisplay password={password} onCopy={handleCopy} copied={copied} />

                    <StrengthMeter strength={strength} />

                    <ConfigurationPanel config={config} setConfig={setConfig} />

                    <GenerateButton onGenerate={handleGenerate} />

                    <PasswordHistory history={history} onCopy={handleCopy} timeAgo={timeAgo} />

                    <footer className="text-sm text-gray-400">Generador de Contraseñas — sin backend · Tailwind + React</footer>
                </div>
            </div>
        </div>
    )
}
