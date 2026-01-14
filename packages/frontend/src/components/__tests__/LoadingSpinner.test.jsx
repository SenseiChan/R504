/* eslint-disable no-unused-vars */
import { render } from '@testing-library/react';
import LoadingSpinner from '../LoadingSpinner';

test('renders spinner container and inner spinner element', () => {
  const { container } = render(<LoadingSpinner />);
  const outer = container.firstChild;
  expect(outer).toBeTruthy();
  const inner = outer.querySelector('div');
  expect(inner).toBeTruthy();
});
