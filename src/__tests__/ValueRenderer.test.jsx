import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ValueRenderer from '../components/values/ValueRenderer'

// Helper to build a simple serialized map with one entry
function makeSerialized(id, entry) {
  return { [id]: entry }
}

describe('ValueRenderer — primitives', () => {
  it('renders a number', () => {
    const serialized = makeSerialized('a', { type: 'number', value: 42 })
    render(<ValueRenderer id="a" serialized={serialized} />)
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('renders a string with quotes', () => {
    const serialized = makeSerialized('a', { type: 'string', value: 'hello' })
    render(<ValueRenderer id="a" serialized={serialized} />)
    expect(screen.getByText(/"hello"/)).toBeInTheDocument()
  })

  it('renders boolean true', () => {
    const serialized = makeSerialized('a', { type: 'boolean', value: true })
    render(<ValueRenderer id="a" serialized={serialized} />)
    expect(screen.getByText('true')).toBeInTheDocument()
  })

  it('renders boolean false', () => {
    const serialized = makeSerialized('a', { type: 'boolean', value: false })
    render(<ValueRenderer id="a" serialized={serialized} />)
    expect(screen.getByText('false')).toBeInTheDocument()
  })

  it('renders null as a badge', () => {
    const serialized = makeSerialized('a', { type: 'null', value: '' })
    render(<ValueRenderer id="a" serialized={serialized} />)
    expect(screen.getByText('null')).toBeInTheDocument()
  })

  it('renders undefined as a badge', () => {
    const serialized = makeSerialized('a', { type: 'undefined' })
    render(<ValueRenderer id="a" serialized={serialized} />)
    expect(screen.getByText('undefined')).toBeInTheDocument()
  })
})
