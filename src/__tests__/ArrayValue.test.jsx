import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ValueRenderer from '../components/values/ValueRenderer'

describe('ArrayValue', () => {
  it('renders a simple array with elements', () => {
    const serialized = {
      root: { type: 'array', value: ['a', 'b'] },
      a: { type: 'number', value: 1 },
      b: { type: 'number', value: 2 },
    }
    render(<ValueRenderer id="root" serialized={serialized} />)
    expect(screen.getByText(/Array\(2\)/)).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
  })

  it('can be collapsed and expanded', () => {
    const serialized = {
      root: { type: 'array', value: ['a'] },
      a: { type: 'string', value: 'hello' },
    }
    render(<ValueRenderer id="root" serialized={serialized} />)

    // starts expanded
    expect(screen.getByText(/"hello"/)).toBeInTheDocument()

    // collapse
    fireEvent.click(screen.getByText(/Array/))
    expect(screen.queryByText(/"hello"/)).not.toBeInTheDocument()

    // expand
    fireEvent.click(screen.getByText(/Array/))
    expect(screen.getByText(/"hello"/)).toBeInTheDocument()
  })
})
