import { NextResponse } from 'next/server'
import crypto from 'crypto'

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWER = 'abcdefghijklmnopqrstuvwxyz'
const NUMBERS = '0123456789'
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?'
const AMBIGUOUS = /[0O1lI|]/g

function buildPools({ useUpper, useLower, useNumbers, useSpecial, excludeAmbiguous }) {
  const pools = []
  if (useUpper) pools.push(excludeAmbiguous ? UPPER.replace(AMBIGUOUS, '') : UPPER)
  if (useLower) pools.push(excludeAmbiguous ? LOWER.replace(AMBIGUOUS, '') : LOWER)
  if (useNumbers) pools.push(excludeAmbiguous ? NUMBERS.replace(AMBIGUOUS, '') : NUMBERS)
  if (useSpecial) pools.push(excludeAmbiguous ? SPECIAL.replace(AMBIGUOUS, '') : SPECIAL)
  return pools
}

function randomChar(pool) {
  return pool[crypto.randomInt(0, pool.length)]
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1)
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function generatePassword(length, pools, excludeDuplicates) {
  const charset = pools.join('')

  if (excludeDuplicates) {
    if (length > charset.length) {
      throw new Error(
        `Cannot generate a ${length}-character password without repeated characters. ` +
        `Only ${charset.length} unique characters are available with the selected options.`
      )
    }
    const available = charset.split('')
    shuffle(available)
    return available.slice(0, length).join('')
  }

  // Guarantee at least one character from each selected category, then fill the rest.
  const chars = pools.map((pool) => randomChar(pool))
  for (let i = chars.length; i < length; i++) {
    chars.push(randomChar(charset))
  }
  return shuffle(chars).join('')
}

export async function POST(request) {
  try {
    const body = await request.json()
    const length = parseInt(body.length, 10)
    const count = parseInt(body.count, 10)
    const useUpper = !!body.useUpper
    const useLower = !!body.useLower
    const useNumbers = !!body.useNumbers
    const useSpecial = !!body.useSpecial
    const excludeAmbiguous = !!body.excludeAmbiguous
    const excludeDuplicates = !!body.excludeDuplicates

    if (!Number.isInteger(length) || length < 1 || length > 128) {
      return NextResponse.json(
        { error: 'Length must be a whole number between 1 and 128.' },
        { status: 400 }
      )
    }
    if (!Number.isInteger(count) || count < 1 || count > 1000) {
      return NextResponse.json(
        { error: 'Count must be a whole number between 1 and 1,000.' },
        { status: 400 }
      )
    }
    if (!useUpper && !useLower && !useNumbers && !useSpecial) {
      return NextResponse.json(
        { error: 'Select at least one character type (uppercase, lowercase, numbers, or special characters).' },
        { status: 400 }
      )
    }

    const pools = buildPools({ useUpper, useLower, useNumbers, useSpecial, excludeAmbiguous })
    if (pools.some((pool) => pool.length === 0)) {
      return NextResponse.json(
        { error: 'Excluding ambiguous characters leaves one of the selected character types empty. Choose another type or disable that option.' },
        { status: 400 }
      )
    }
    if (!excludeDuplicates && length < pools.length) {
      return NextResponse.json(
        { error: `Length must be at least ${pools.length} to include one character from each selected type.` },
        { status: 400 }
      )
    }

    const passwords = []
    for (let i = 0; i < count; i++) {
      passwords.push(generatePassword(length, pools, excludeDuplicates))
    }

    return NextResponse.json({ passwords, length, count })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}
