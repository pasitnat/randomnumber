'use client'

import { useState } from 'react'

export default function Home() {
  const [tab, setTab] = useState('number')

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex items-start justify-center py-16 px-4">
      <div className="w-full max-w-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-700 mb-2">Random Generator</h1>
          <p className="text-gray-500 text-sm">
            Generate random numbers or strong, customizable passwords
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-white rounded-xl shadow p-1 mb-6">
          <button
            onClick={() => setTab('number')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'number' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Number Generator
          </button>
          <button
            onClick={() => setTab('password')}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              tab === 'password' ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Password Generator
          </button>
        </div>

        {tab === 'number' ? <NumberGenerator /> : <PasswordGenerator />}
      </div>
    </main>
  )
}

function NumberGenerator() {
  const [digits, setDigits] = useState('')
  const [count, setCount] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  // Show the max unique numbers possible for the selected digit count
  const maxPossible =
    digits && parseInt(digits) >= 1 && parseInt(digits) <= 10
      ? Math.pow(10, parseInt(digits)).toLocaleString()
      : null

  async function handleGenerate(e) {
    e.preventDefault()
    setError('')
    setResults([])
    setLoading(true)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ digits: parseInt(digits), count: parseInt(count) }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Something went wrong.')
      } else {
        setResults(data.numbers)
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleCopyAll() {
    navigator.clipboard.writeText(results.join('\n')).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <>
      {/* Form */}
      <form
        onSubmit={handleGenerate}
        className="bg-white rounded-2xl shadow-lg p-8 mb-6 space-y-6"
      >
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Number of Digits
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={digits}
            onChange={(e) => setDigits(e.target.value)}
            placeholder="e.g. 6"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
          {maxPossible && (
            <p className="text-xs text-gray-400 mt-1">
              Max unique numbers possible: <span className="font-mono text-indigo-500">{maxPossible}</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            How Many to Generate
          </label>
          <input
            type="number"
            min="1"
            max="100000"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            placeholder="e.g. 10"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner />
              Generating…
            </span>
          ) : (
            'Generate'
          )}
        </button>
      </form>

      {error && <ErrorBox message={error} />}

      {results.length > 0 && (
        <ResultsBox
          title={`${results.length.toLocaleString()} unique number${results.length !== 1 ? 's' : ''}`}
          items={results}
          copied={copied}
          onCopyAll={handleCopyAll}
        />
      )}
    </>
  )
}

function PasswordGenerator() {
  const [length, setLength] = useState('16')
  const [count, setCount] = useState('5')
  const [useUpper, setUseUpper] = useState(true)
  const [useLower, setUseLower] = useState(true)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useSpecial, setUseSpecial] = useState(true)
  const [excludeAmbiguous, setExcludeAmbiguous] = useState(false)
  const [excludeDuplicates, setExcludeDuplicates] = useState(false)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  async function handleGenerate(e) {
    e.preventDefault()
    setError('')
    setResults([])
    setLoading(true)

    try {
      const res = await fetch('/api/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          length: parseInt(length),
          count: parseInt(count),
          useUpper,
          useLower,
          useNumbers,
          useSpecial,
          excludeAmbiguous,
          excludeDuplicates,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Something went wrong.')
      } else {
        setResults(data.passwords)
      }
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleCopyAll() {
    navigator.clipboard.writeText(results.join('\n')).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <>
      <form
        onSubmit={handleGenerate}
        className="bg-white rounded-2xl shadow-lg p-8 mb-6 space-y-6"
      >
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Password Length
          </label>
          <input
            type="number"
            min="1"
            max="128"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            placeholder="e.g. 16"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            How Many to Generate
          </label>
          <input
            type="number"
            min="1"
            max="1000"
            value={count}
            onChange={(e) => setCount(e.target.value)}
            placeholder="e.g. 5"
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Character Types
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Checkbox label="Uppercase (A-Z)" checked={useUpper} onChange={setUseUpper} />
            <Checkbox label="Lowercase (a-z)" checked={useLower} onChange={setUseLower} />
            <Checkbox label="Numbers (0-9)" checked={useNumbers} onChange={setUseNumbers} />
            <Checkbox label="Special (!@#$…)" checked={useSpecial} onChange={setUseSpecial} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Options
          </label>
          <div className="space-y-2">
            <Checkbox
              label="Exclude ambiguous characters (0, O, 1, l, I, |)"
              checked={excludeAmbiguous}
              onChange={setExcludeAmbiguous}
            />
            <Checkbox
              label="Exclude duplicate characters (no repeats in a password)"
              checked={excludeDuplicates}
              onChange={setExcludeDuplicates}
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner />
              Generating…
            </span>
          ) : (
            'Generate'
          )}
        </button>
      </form>

      {error && <ErrorBox message={error} />}

      {results.length > 0 && (
        <ResultsBox
          title={`${results.length.toLocaleString()} password${results.length !== 1 ? 's' : ''}`}
          items={results}
          copied={copied}
          onCopyAll={handleCopyAll}
          columns="grid-cols-1 sm:grid-cols-2"
        />
      )}
    </>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-400"
      />
      {label}
    </label>
  )
}

function Spinner() {
  return (
    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
  )
}

function ErrorBox({ message }) {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-4 mb-6 text-sm">
      {message}
    </div>
  )
}

function ResultsBox({ title, items, copied, onCopyAll, columns = 'grid-cols-3 sm:grid-cols-4' }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold text-gray-700">{title}</h2>
        <button
          onClick={onCopyAll}
          className="text-sm text-indigo-600 hover:text-indigo-800 font-medium transition-colors"
        >
          {copied ? '✓ Copied!' : 'Copy All'}
        </button>
      </div>
      <div className={`grid ${columns} gap-2 max-h-96 overflow-y-auto pr-1`}>
        {items.map((item, i) => (
          <div
            key={i}
            className="font-mono text-center bg-indigo-50 text-indigo-800 rounded-lg py-1.5 px-2 text-sm break-all"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}
