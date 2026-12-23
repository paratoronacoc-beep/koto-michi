import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App Smoke Render', () => {
  it('renders KotoMichi dashboard and navigation landmarks without crashing', async () => {
    render(<App />);
    expect(await screen.findByText('Selamat datang di KotoMichi')).toBeInTheDocument();
    expect(screen.getAllByText('Hiragana (あ)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Kana Writing Lab').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Budaya & Kerja Jepang').length).toBeGreaterThan(0);
  });
});
