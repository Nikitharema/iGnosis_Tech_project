import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { ProductsPage } from '../pages/ProductsPage'

function renderProductsRoute() {
  return render(
    <MemoryRouter initialEntries={['/products']}>
      <Routes>
        <Route path="/products" element={<ProductsPage />} />
      </Routes>
    </MemoryRouter>,
  )
}

describe('ProductsPage', () => {
  test('renders products list', async () => {
    renderProductsRoute()

    expect(
      await screen.findByText(/Noise-Canceling Headphones/i),
    ).toBeInTheDocument()
  })

  test('search filters results', async () => {
    renderProductsRoute()
    const user = userEvent.setup()

    const searchInput = screen.getByLabelText(/search products/i)
    await user.clear(searchInput)
    await user.type(searchInput, 'Mouse')

    expect(await screen.findByText(/Wireless Mouse/i)).toBeInTheDocument()
    expect(
      screen.queryByText(/Noise-Canceling Headphones/i),
    ).not.toBeInTheDocument()
  })

  test('shows loading state before fetch resolves', async () => {
    renderProductsRoute()

    await waitFor(() =>
      expect(screen.getAllByTestId('product-skeleton').length).toBeGreaterThan(
        0,
      ),
    )
  })
})

