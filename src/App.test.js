// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Flake8Fattoush title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Flake8Fattoush/i);
    expect(titleElement).toBeInTheDocument();
});
