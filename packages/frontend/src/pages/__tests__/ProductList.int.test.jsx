import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import ProductList from '../ProductList';

const PRODUCTS = [
  { id: 1, name: 'Clavier', price: 49.9 },
  { id: 2, name: 'Souris', price: 29.9 },
  { id: 3, name: 'Écran', price: 199.9 }
];

test('affiche la liste des produits chargés depuis l’API', async () => {
  axios.get.mockResolvedValueOnce({ data: { data: PRODUCTS } });

  render(
    <MemoryRouter>
      <ProductList />
    </MemoryRouter>
  );

  for (const p of PRODUCTS) {
    expect(await screen.findByText(new RegExp(p.name, 'i'))).toBeInTheDocument();
  }

  expect(axios.get).toHaveBeenCalledWith(expect.stringMatching(/\/products$/), expect.any(Object));
});

test('filtre les produits localement', async () => {
  axios.get.mockResolvedValueOnce({ data: { data: PRODUCTS } });

  render(
    <MemoryRouter>
      <ProductList />
    </MemoryRouter>
  );

  await screen.findByText(/clavier/i);

  const input = screen.getByPlaceholderText(/rechercher|search/i);
  fireEvent.change(input, { target: { value: 'souris' } });

  await waitFor(() => {
    expect(screen.queryByText(/clavier/i)).not.toBeInTheDocument();
    expect(screen.getByText(/souris/i)).toBeInTheDocument();
  });
});
