/* eslint-disable no-unused-vars */
import { render, screen } from '@testing-library/react';
import ErrorBoundary from '../ErrorBoundary';

function Problem() {
  throw new Error('Test failure');
}

test('catches errors from children and displays fallback UI', () => {
  // suppress React error output for clean test logs
  const originalError = console.error;
  console.error = () => {};

  render(
    <ErrorBoundary>
      <Problem />
    </ErrorBoundary>
  );

  expect(screen.getByText(/Something went wrong!/i)).toBeInTheDocument();
  expect(screen.getByText(/Test failure/i)).toBeInTheDocument();

  console.error = originalError;
});
