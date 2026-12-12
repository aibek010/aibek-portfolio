import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '@/App';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xoewqpnd';

function mockFetch(response: { ok: boolean; status?: number }) {
  return vi.fn().mockResolvedValue({
    ok: response.ok,
    status: response.status ?? (response.ok ? 200 : 500),
    json: async () => (response.ok ? { ok: true } : { error: 'failed' }),
  });
}

async function fillAndSubmitForm({ name = 'Test', email = 'test@example.com', message = 'Hello' } = {}) {
  await userEvent.type(screen.getByLabelText(/name field/i), name);
  await userEvent.type(screen.getByLabelText(/email field/i), email);
  await userEvent.type(screen.getByLabelText(/message field/i), message);
  await userEvent.click(screen.getByRole('button', { name: /send message/i }));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('contact section behaviour', () => {
  it('shows real social cards with secure external links', () => {
    render(<App />);
    const instagram = screen.getByRole('link', { name: /instagram/i });
    const telegram = screen.getByRole('link', { name: /telegram/i });
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/aibekdoskeev1/');
    expect(telegram).toHaveAttribute('href', 'https://t.me/aineed_d6');
    for (const link of [instagram, telegram]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
      expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'));
    }
    expect(screen.getByText('@aibekdoskeev1')).toBeInTheDocument();
    expect(screen.getByText('@aineed_d6')).toBeInTheDocument();
    expect(screen.queryByText(/not provided yet/i)).not.toBeInTheDocument();
  });

  it('shows validation errors when submitting empty fields', async () => {
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getAllByText(/please fill in this field/i).length).toBe(3);
  });

  it('rejects an invalid email without sending anything', async () => {
    const fetchMock = mockFetch({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await userEvent.type(screen.getByLabelText(/email field/i), 'not-an-email');
    await userEvent.type(screen.getByLabelText(/name field/i), 'Test');
    await userEvent.type(screen.getByLabelText(/message field/i), 'Hello');
    await userEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('shows success only after the server confirms delivery', async () => {
    const fetchMock = mockFetch({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await fillAndSubmitForm();
    await screen.findByText(/your message was sent successfully/i);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      FORMSPREE_ENDPOINT,
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('shows an error state when the server rejects the message', async () => {
    const fetchMock = mockFetch({ ok: false, status: 500 });
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await fillAndSubmitForm();
    expect(await screen.findByText(/could not be sent/i)).toBeInTheDocument();
  });

  it('sends the Formspree request in Russian too', async () => {
    const fetchMock = mockFetch({ ok: true });
    vi.stubGlobal('fetch', fetchMock);
    render(<App />);
    await userEvent.click(screen.getByRole('button', { name: /Русский/ }));
    await userEvent.type(screen.getByLabelText(/поле имени/i), 'Тест');
    await userEvent.type(screen.getByLabelText(/поле email/i), 'test@example.com');
    await userEvent.type(screen.getByLabelText(/поле сообщения/i), 'Привет');
    await userEvent.click(screen.getByRole('button', { name: /отправить/i }));
    expect(await screen.findByText(/сообщение успешно отправлено/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe('content integrity', () => {
  it('does not render a personal photograph', () => {
    render(<App />);
    expect(document.querySelector('img')).toBeNull();
  });

  it('shows the AD monogram in hero and footer', () => {
    render(<App />);
    expect(screen.getAllByText('AD').length).toBeGreaterThanOrEqual(2);
  });

  it('renders the Smart Campus project', () => {
    render(<App />);
    expect(screen.getAllByText(/Smart Campus Room Availability Checker/).length).toBeGreaterThan(0);
  });
});
