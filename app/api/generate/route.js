import { NextResponse } from 'next/server'

/**
 * Generate `count` unique random numbers, each zero-padded to `digits` digits.
 * Uses Fisher-Yates partial shuffle when count > 50% of the pool,
 * otherwise samples via a Set for efficiency.
 */
function generateUniqueNumbers(digits, count) {
  // Maximum unique values for this digit count: 10^digits
  const maxPossible = Math.pow(10, digits)

  if (count > maxPossible) {
    throw new Error(
      `Cannot generate ${count} unique ${digits}-digit numbers. ` +
      `The maximum for ${digits} digit${digits === 1 ? '' : 's'} is ${maxPossible.toLocaleString()}.`
    )
  }

  const results = []

  if (count > maxPossible / 2) {
    // Build the full pool and partially shuffle (Fisher-Yates)
    const pool = Array.from({ length: maxPossible }, (_, i) => i)
    for (let i = 0; i < count; i++) {
      const j = i + Math.floor(Math.random() * (maxPossible - i))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
      results.push(pool[i])
    }
  } else {
    // Sample into a Set until we have enough unique values
    const seen = new Set()
    while (seen.size < count) {
      seen.add(Math.floor(Math.random() * maxPossible))
    }
    seen.forEach((n) => results.push(n))
  }

  // Zero-pad each number to the requested digit width
  return results.map((n) => String(n).padStart(digits, '0'))
}

export async function POST(request) {
  try {
    const body = await request.json()
    const digits = parseInt(body.digits, 10)
    const count = parseInt(body.count, 10)

    // Validate inputs
    if (!Number.isInteger(digits) || digits < 1 || digits > 10) {
      return NextResponse.json(
        { error: 'Digits must be a whole number between 1 and 10.' },
        { status: 400 }
      )
    }
    if (!Number.isInteger(count) || count < 1 || count > 100000) {
      return NextResponse.json(
        { error: 'Count must be a whole number between 1 and 100,000.' },
        { status: 400 }
      )
    }

    const numbers = generateUniqueNumbers(digits, count)
    return NextResponse.json({ numbers, digits, count })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}
