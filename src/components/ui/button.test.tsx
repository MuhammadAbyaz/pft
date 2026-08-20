import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { Button } from './button'

describe('Button', () => {
  it('renders the shadcn button with its label', () => {
    render(<Button>Get started</Button>)
    expect(screen.getByRole('button', { name: 'Get started' })).toBeVisible()
  })
})
