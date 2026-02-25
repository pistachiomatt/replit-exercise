import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ValueRenderer from '../components/values/ValueRenderer'

describe('CircularRef', () => {
  const circularSerialized = {
    root: {
      type: 'object',
      value: [{ key: 'k1', value: 'root' }],
    },
    k1: { type: 'string', value: 'self' },
  }

  it('shows [Circular] for circular references', () => {
    render(<ValueRenderer id="root" serialized={circularSerialized} />)
    expect(screen.getByText(/Circular/)).toBeInTheDocument()
  })

  it('can expand a circular reference to see the value again', () => {
    render(<ValueRenderer id="root" serialized={circularSerialized} />)

    // The circular ref is collapsed by default
    const circularEl = screen.getByText(/Circular/)
    fireEvent.click(circularEl)

    // After expanding, we should see another Object with the same structure
    const objects = screen.getAllByText(/Object/)
    expect(objects.length).toBeGreaterThanOrEqual(2)
  })

  it('shows circular ref for arrays too', () => {
    const serialized = {
      root: { type: 'array', value: ['root'] },
    }
    render(<ValueRenderer id="root" serialized={serialized} />)
    expect(screen.getByText(/Circular/)).toBeInTheDocument()
  })
})
