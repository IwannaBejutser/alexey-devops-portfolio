import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../app/App';

describe('portfolio smoke tests', () => {
  it('renders every primary section', () => {
    const { container } = render(<App />);
    for (const id of ['hero', 'system', 'practice', 'profile', 'contact']) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('opens and closes the mobile navigation', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'Open navigation' }));
    expect(container.querySelector('#mobile-navigation')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close navigation' }));
    await waitFor(() =>
      expect(
        container.querySelector('#mobile-navigation'),
      ).not.toBeInTheDocument(),
    );
  });

  it('switches language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Переключить на русский' }),
    );
    expect(document.documentElement).toHaveAttribute('lang', 'ru');
    expect(
      screen.getByRole('button', { name: 'Switch to English' }),
    ).toBeInTheDocument();
  });

  it('switches theme', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(document.documentElement).not.toHaveClass('dark');
    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(document.documentElement).toHaveClass('dark');
  });

  it('reveals Contact when it enters the viewport', async () => {
    const { container } = render(<App />);
    const contact = container.querySelector<HTMLElement>('#contact');
    expect(contact).toBeInTheDocument();

    Object.defineProperty(contact, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({
        top: 100,
        bottom: 700,
        left: 0,
        right: 1000,
        width: 1000,
        height: 600,
        x: 0,
        y: 100,
        toJSON: () => ({}),
      }),
    });
    fireEvent.scroll(window);

    await waitFor(() =>
      expect(contact).toHaveAttribute('data-visible', 'true'),
    );
  });

  it('keeps scroll stages synchronized during fast and reverse scrolling', async () => {
    const { container } = render(<App />);
    const direction = container.querySelector<HTMLElement>(
      '#direction > section',
    );
    const practice = container.querySelector<HTMLElement>('#practice');
    expect(direction).toBeInTheDocument();
    expect(practice).toBeInTheDocument();

    let directionTop = 0;
    let practiceTop = 4800;
    Object.defineProperty(direction, 'offsetHeight', { value: 3200 });
    Object.defineProperty(practice, 'offsetHeight', { value: 4320 });
    Object.defineProperty(direction, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: directionTop, bottom: directionTop + 3200 }),
    });
    Object.defineProperty(practice, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: practiceTop, bottom: practiceTop + 4320 }),
    });

    directionTop = -1900;
    fireEvent.scroll(window);
    await waitFor(() =>
      expect(
        container.querySelector('[data-direction-stage="2"]'),
      ).toHaveAttribute('data-active', 'true'),
    );

    directionTop = -300;
    fireEvent.scroll(window);
    await waitFor(() =>
      expect(
        container.querySelector('[data-direction-stage="0"]'),
      ).toHaveAttribute('data-active', 'true'),
    );

    practiceTop = -3000;
    fireEvent.scroll(window);
    await waitFor(() =>
      expect(container.querySelector('[data-lab-stage="3"]')).toHaveAttribute(
        'data-active',
        'true',
      ),
    );

    practiceTop = -900;
    fireEvent.scroll(window);
    await waitFor(() =>
      expect(container.querySelector('[data-lab-stage="1"]')).toHaveAttribute(
        'data-active',
        'true',
      ),
    );
  });

  it('keeps the Home Lab sticky and stage-driven on mobile', async () => {
    const originalWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      value: 390,
    });

    const { container } = render(<App />);
    const practice = container.querySelector<HTMLElement>('#practice');
    expect(practice).toBeInTheDocument();
    expect(container.querySelector('[data-lab-mobile-sticky]')).toHaveClass(
      'sticky',
    );
    Object.defineProperty(practice, 'offsetHeight', { value: 4320 });
    Object.defineProperty(practice, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: -3000, bottom: 1320 }),
    });

    fireEvent.scroll(window);
    await waitFor(() =>
      expect(
        container.querySelector('[data-lab-mobile-stage]'),
      ).toHaveAttribute('data-lab-mobile-stage', '3'),
    );

    Object.defineProperty(window, 'innerWidth', {
      configurable: true,
      value: originalWidth,
    });
  });

  it('swaps Direction copy by scroll stage on mobile', async () => {
    const { container } = render(<App />);
    const direction = container.querySelector<HTMLElement>(
      '#direction > section',
    );
    expect(direction).toBeInTheDocument();
    expect(
      container.querySelector('[data-direction-mobile-sticky]'),
    ).toHaveClass('sticky');

    Object.defineProperty(direction, 'offsetHeight', { value: 3200 });
    Object.defineProperty(direction, 'getBoundingClientRect', {
      configurable: true,
      value: () => ({ top: -1900, bottom: 1300 }),
    });

    fireEvent.scroll(window);
    await waitFor(() =>
      expect(
        container.querySelector('[data-direction-mobile-stage]'),
      ).toHaveAttribute('data-direction-mobile-stage', '2'),
    );
  });

  it('runs safe terminal commands', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole('textbox', { name: 'Terminal command' });
    await user.type(input, 'projects{Enter}');

    const log = screen.getByRole('log', { name: 'Terminal output' });
    expect(log).toHaveTextContent('Linux Homelab Infrastructure');
    expect(log).toHaveTextContent('DevOps Portfolio');
  });

  it('autocompletes terminal commands with Tab', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByRole('textbox', { name: 'Terminal command' });
    await user.type(input, 'pro');
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(input).toHaveValue('projects');
  });

  it('filters knowledge nodes and supports arrow-key navigation', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);

    await user.click(screen.getByRole('button', { name: 'LEARNING' }));
    expect(
      container.querySelectorAll('button[aria-label^="Ansible:"]'),
    ).toHaveLength(2);
    expect(
      container.querySelectorAll('button[aria-label^="Terraform:"]'),
    ).toHaveLength(0);

    await user.click(screen.getByRole('button', { name: 'ALL' }));
    const mobileLinux = container.querySelector<HTMLButtonElement>(
      '.md\\:hidden button[aria-label^="Linux:"]',
    );
    const mobileGit = container.querySelector<HTMLButtonElement>(
      '.md\\:hidden button[aria-label^="Git:"]',
    );
    expect(mobileLinux).toBeInTheDocument();
    expect(mobileGit).toBeInTheDocument();
    mobileLinux?.focus();
    fireEvent.keyDown(mobileLinux!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(mobileGit);
  });

  it('updates publication metadata for the selected language', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(
      screen.getByRole('button', { name: 'Переключить на русский' }),
    );
    expect(document.title).toContain('Алексей');
    expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
      'content',
      expect.stringContaining('Linux-инфраструктура'),
    );
    expect(document.querySelector('#person-schema')).toHaveTextContent(
      'Junior DevOps Engineer',
    );
  });

  it('exposes both resume PDFs', () => {
    render(<App />);
    expect(
      screen.getByRole('link', { name: 'PDF НА РУССКОМ' }),
    ).toHaveAttribute('href', '/resume/alexey-resume-ru.pdf');
    expect(
      screen.getByRole('link', { name: 'PDF IN ENGLISH' }),
    ).toHaveAttribute('href', '/resume/alexey-resume-en.pdf');
  });
});
