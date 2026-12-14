// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders TokenConsensusKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/TokenConsensusKit/i);
    expect(titleElement).toBeInTheDocument();
});
