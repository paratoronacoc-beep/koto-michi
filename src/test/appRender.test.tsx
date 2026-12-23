import { describe, expect, it } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../App';

describe('App Smoke Render (V1 + V2 Landmarks)', () => {
  it('renders KotoMichi dashboard and all primary V1 + V2 navigation landmarks without crashing', async () => {
    render(<App />);
    expect(await screen.findByText('Selamat datang di KotoMichi')).toBeInTheDocument();
    expect(screen.getAllByText('Hiragana (あ)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Kana Writing Lab').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Koto Focus (Timer)').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Study League').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Culture Academy').length).toBeGreaterThan(0);
  });
});
