import { render, screen } from '@testing-library/react';
import App from './App';

// Jest (via Create React App) ne sait pas résoudre les exports de
// react-router-dom v7 : on remplace le routeur par un double minimal
// qui rend uniquement la page d'accueil.
jest.mock('react-router-dom', () => ({
  BrowserRouter: ({ children }) => <>{children}</>,
  Routes: ({ children }) => <>{children}</>,
  Route: ({ path, element }) => (path === '/' ? element : null),
  Link: ({ to, children, ...props }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
  useLocation: () => ({ pathname: '/', hash: '' }),
}), { virtual: true });

test('affiche le nom et le rôle dans le hero', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/AHOUSSI/i);
  expect(screen.getByText(/Data & AI Developer/i)).toBeInTheDocument();
});
