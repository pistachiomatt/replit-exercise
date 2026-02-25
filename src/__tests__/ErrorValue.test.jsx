import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ValueRenderer from '../components/values/ValueRenderer'

describe('ErrorValue', () => {
  const errorSerialized = {
    root: {
      type: 'error',
      value: {
        name: 'ReferenceError',
        message: 'x is not defined',
        stack: 'ReferenceError: x is not defined\n    at eval.js:1:1',
      },
    },
  }

  it('renders error name and message', () => {
    render(<ValueRenderer id="root" serialized={errorSerialized} />)
    expect(screen.getByText('ReferenceError')).toBeInTheDocument()
    expect(screen.getByText('x is not defined')).toBeInTheDocument()
  })

  it('has a collapsible stack trace', () => {
    render(<ValueRenderer id="root" serialized={errorSerialized} />)

    // Stack should be hidden by default
    expect(screen.queryByText(/at eval\.js/)).not.toBeInTheDocument()

    // Click to show stack
    fireEvent.click(screen.getByText(/Stack trace/))
    expect(screen.getByText(/at eval\.js/)).toBeInTheDocument()
  })
})
