import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import AddProduct from '../AddProduct';

function fill(label, value) {
  const el = screen.getByPlaceholderText(new RegExp(label, 'i'));
  fireEvent.change(el, { target: { value } });
}

test('affiche une erreur si champs requis manquants', async () => {
  render(
    <MemoryRouter>
      <AddProduct />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: /ajouter|add/i }));

  const errors = await screen.findAllByText(/(requis|required|obligatoire)/i);
  expect(errors.length).toBeGreaterThan(0);
});

test('soumet un produit valide', async () => {
  axios.post.mockResolvedValueOnce({ data: { id: 10, name: 'Casque', price: 79.9 } });

  render(
    <MemoryRouter>
      <AddProduct />
    </MemoryRouter>
  );

  fill('product name', 'Casque');
  fill('price', '79.9');
  fill('stock', '10');
  fireEvent.click(screen.getByRole('button', { name: /ajouter|add/i }));

  await waitFor(() => {
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringMatching(/\/products$/),
      expect.objectContaining({ name: 'Casque', price: '79.9' }),
      expect.any(Object)
    );
  });
});
