import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import Login from '../Login';

function setup() {
  render(
    <MemoryRouter>
      <Login />
    </MemoryRouter>
  );
}

test('soumet un login valide et stocke le token', async () => {
  axios.post.mockResolvedValueOnce({
    data: { token: 'fake-token', user: { id: 1, email: 'a@b.c' } }
  });

  setup();

  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'a@b.c' } });
  fireEvent.change(screen.getByLabelText(/mot de passe|password/i), {
    target: { value: 'secret' }
  });
  fireEvent.click(screen.getByRole('button', { name: /se connecter|login/i }));

  await waitFor(() => {
    expect(localStorage.getItem('token')).toBe('fake-token');
  });

  expect(axios.post).toHaveBeenCalledWith(expect.stringMatching(/auth\/login/i), {
    email: 'a@b.c',
    password: 'secret'
  });
});

test('affiche un message d’erreur si le login échoue', async () => {
  axios.post.mockRejectedValueOnce(new Error('Bad credentials'));

  setup();

  fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'wrong@b.c' } });
  fireEvent.change(screen.getByLabelText(/mot de passe|password/i), {
    target: { value: 'nope' }
  });
  fireEvent.click(screen.getByRole('button', { name: /se connecter|login/i }));

  const err = await screen.findByText(/(erreur|invalid|incorrect)/i);
  expect(err).toBeInTheDocument();
});
