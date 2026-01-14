import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import AddProduct from '../AddProduct';

function fill(label, value) {
  const el = screen.getByLabelText(new RegExp(label, 'i'));
  fireEvent.change(el, { target: { value } });
}

test('affiche une erreur si champs requis manquants', async () => {
  render(
    <MemoryRouter>
      <AddProduct />
    </MemoryRouter>
  );

  fireEvent.click(screen.getByRole('button', { name: /ajouter|add/i }));

  expect(await screen.findAllByText(/(requis|required|obligatoire)/i)).toHaveLength(expect.any(Number));
});

test('soumet un produit valide', async () => {
  axios.post.mockResolvedValueOnce({ data: { id: 10, name: 'Casque', price: 79.9 } });

  render(
    <MemoryRouter>
      <AddProduct />
    </MemoryRouter>
  );

  fill('nom', 'Casque');
  fill('prix', '79.9');
  fireEvent.click(screen.getByRole('button', { name: /ajouter|add/i }));

  await waitFor(() => {
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringMatching(/\/products$/),
      expect.objectContaining({ name: 'Casque', price: 79.9 })
    );
  });
});
