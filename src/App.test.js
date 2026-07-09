import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the landing page sections', () => {
  render(<App />);

  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /futuretech academy/i })).toBeInTheDocument();
  expect(screen.getByText(/learn the skills/i)).toBeInTheDocument();
  expect(screen.getByText(/about futuretech academy/i)).toBeInTheDocument();
});
