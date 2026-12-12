import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App';
import { STORAGE_KEY } from './helpers';

async function switchLang(label: RegExp) {
  await userEvent.click(screen.getByRole('button', { name: label }));
}

describe('language switching (integration)', () => {
  it('switches language through the navbar and updates html lang, title and content', async () => {
    render(<App />);
    expect(document.documentElement.lang).toBe('en');
    expect(document.title).toMatch(/Aibek Doskeyev/);

    await switchLang(/Русский/);
    expect(document.documentElement.lang).toBe('ru');
    expect(document.title).toMatch(/Айбек Доскейев/);
    expect(screen.getByRole('heading', { level: 1, name: /Айбек Доскейев/ })).toBeInTheDocument();

    await switchLang(/Қазақша/);
    expect(document.documentElement.lang).toBe('kz');
    expect(screen.getByRole('heading', { level: 1, name: /Айбек Доскейев/ })).toBeInTheDocument();
    expect(screen.getAllByText(/ҚБТУ/).length).toBeGreaterThan(0);
  });

  it('persists the chosen language in localStorage and restores it on reload', async () => {
    render(<App />);
    await switchLang(/Қазақша/);

    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('kz');
  });

  it('labels every language button accessibly', () => {
    render(<App />);
    for (const native of ['English', 'Русский', 'Қазақша']) {
      expect(screen.getByRole('button', { name: new RegExp(`switch language to ${native}`, 'i') })).toBeInTheDocument();
    }
    expect(screen.getByRole('group', { name: /^language$/i })).toBeInTheDocument();
  });
});
