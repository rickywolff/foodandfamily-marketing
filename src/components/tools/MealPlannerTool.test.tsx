import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import MuiThemeProvider from '@/components/providers/MuiThemeProvider'
import MealPlannerTool from './MealPlannerTool'

describe('MealPlannerTool', () => {
  it('generates a seven day plan and links to the app', () => {
    render(
      <MuiThemeProvider>
        <MealPlannerTool />
      </MuiThemeProvider>,
    )

    fireEvent.change(screen.getByLabelText('Household size'), { target: { value: '3' } })
    fireEvent.change(screen.getByLabelText('Meal style'), { target: { value: 'kid-friendly' } })
    fireEvent.click(screen.getByRole('button', { name: 'Build plan' }))

    expect(screen.getByText('Monday')).toBeInTheDocument()
    expect(screen.getAllByText(/3 servings/).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: 'Save this in Food & Family' })).toHaveAttribute('href', 'https://app.foodandfamily.app')
  })
})
