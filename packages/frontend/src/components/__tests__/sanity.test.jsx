import { render, screen } from '@testing-library/react';

test('sanity render plain element', () => {
  render(<div>hello</div>);
  expect(screen.getByText('hello')).toBeInTheDocument();
});
