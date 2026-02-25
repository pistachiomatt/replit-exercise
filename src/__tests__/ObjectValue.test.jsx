import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ValueRenderer from '../components/values/ValueRenderer'

describe('ObjectValue', () => {
  it('renders a simple object with key-value pairs', () => {
    const serialized = {
      root: {
        type: 'object',
        value: [{ key: 'k1', value: 'v1' }],
      },
      k1: { type: 'string', value: 'name' },
      v1: { type: 'string', value: 'Alice' },
    }
    render(<ValueRenderer id="root" serialized={serialized} />)
    expect(screen.getByText(/Object/)).toBeInTheDocument()
    // Keys render as plain labels (not quoted)
    expect(screen.getByText('name:')).toBeInTheDocument()
    // Values render with their type styling (strings get quotes)
    expect(screen.getByText(/"Alice"/)).toBeInTheDocument()
  })

  it('can be collapsed and expanded', () => {
    const serialized = {
      root: {
        type: 'object',
        value: [{ key: 'k1', value: 'v1' }],
      },
      k1: { type: 'string', value: 'x' },
      v1: { type: 'number', value: 1 },
    }
    render(<ValueRenderer id="root" serialized={serialized} />)

    // Should start expanded (root level)
    expect(screen.getByText('1')).toBeInTheDocument()

    // Click to collapse
    fireEvent.click(screen.getByText(/Object/))
    expect(screen.queryByText('1')).not.toBeInTheDocument()

    // Click to expand again
    fireEvent.click(screen.getByText(/Object/))
    expect(screen.getByText('1')).toBeInTheDocument()
  })

  it('renders nested objects (collapsed by default, expandable)', () => {
    const serialized = {
      root: {
        type: 'object',
        value: [{ key: 'k1', value: 'inner' }],
      },
      k1: { type: 'string', value: 'nested' },
      inner: {
        type: 'object',
        value: [{ key: 'k2', value: 'v2' }],
      },
      k2: { type: 'string', value: 'a' },
      v2: { type: 'number', value: 99 },
    }
    render(<ValueRenderer id="root" serialized={serialized} />)

    // Nested object starts collapsed
    expect(screen.queryByText('99')).not.toBeInTheDocument()

    // Expand the nested object
    const innerObjects = screen.getAllByText(/Object/)
    fireEvent.click(innerObjects[1]) // the nested one
    expect(screen.getByText('99')).toBeInTheDocument()
  })
})
