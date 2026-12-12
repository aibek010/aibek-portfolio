import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App';

const SECTIONS = [
  'home',
  'about',
  'education',
  'achievements',
  'skills',
  'subjects',
  'projects',
  'football',
  'interests',
  'future',
  'contact',
] as const;

describe('navigation', () => {
  it('renders one anchor per section with matching ids in the document', () => {
    render(<App />);
    for (const id of SECTIONS) {
      const links = screen.getAllByRole('link', { name: new RegExp(id, 'i') });
      expect(links.length).toBeGreaterThan(0);
      expect(document.getElementById(id)).not.toBeNull();
    }
    const football = screen.getAllByRole('link', { name: /football/i });
    expect(football.length).toBeGreaterThan(0);
    expect(document.getElementById('football')).not.toBeNull();
    const interests = screen.getAllByRole('link', { name: /interests/i });
    expect(interests.length).toBeGreaterThan(0);
    expect(document.getElementById('interests')).not.toBeNull();
  });

  it('renders exactly eleven main sections and a mobile menu toggle', () => {
    render(<App />);
    for (const id of SECTIONS) {
      expect(document.getElementById(id)).not.toBeNull();
    }
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toBeInTheDocument();
  });

  it('opens and closes the mobile navigation menu', async () => {
    render(<App />);
    const open = screen.getByRole('button', { name: /open navigation menu/i });
    await userEvent.click(open);
    expect(screen.getByRole('button', { name: /close navigation menu/i })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /close navigation menu/i }));
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toBeInTheDocument();
  });

  it('renders headings for every section', () => {
    render(<App />);
    expect(document.getElementById('hero-name')).not.toBeNull();
    for (const id of SECTIONS.filter((s) => s !== 'home')) {
      expect(document.getElementById(`${id}-title`)).not.toBeNull();
    }
  });
});
