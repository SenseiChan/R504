import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navigation from '../Navigation';

test('affiche les liens principaux', () => {
  render(
    <MemoryRouter>
      <Navigation onLogout={() => {}} />
    </MemoryRouter>
  );

  expect(screen.getByRole('link', { name: /produits/i })).toBeInTheDocument();
});

test('clique sur Déconnexion appelle le callback', () => {
  const onLogout = jest.fn();

  render(
    <MemoryRouter>
      <Navigation onLogout={onLogout} />
    </MemoryRouter>
  );

  const btn = screen.getByRole('button', { name: /déconnexion|logout/i });
  fireEvent.click(btn);
  expect(onLogout).toHaveBeenCalled();
});
