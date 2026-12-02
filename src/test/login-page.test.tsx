import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { AuthContext, type AuthContextValue } from '../context/auth-context';
import type { AuthUser } from '../models/auth.types';
import { LoginPage } from '../pages/LoginPage';

const user: AuthUser = {
  id: 'user-01',
  name: 'Ana Torres',
  email: 'ana@example.com',
  role: 'user',
  createdAt: '2026-10-14T00:00:00.000Z',
  updatedAt: '2026-10-14T00:00:00.000Z',
};

describe('LoginPage', () => {
  it('envía el correo y la contraseña escritos', async () => {
    const login = vi.fn(async () => user);
    const value: AuthContextValue = {
      status: 'anonymous',
      user: null,
      accessToken: null,
      sessionMessage: '',
      login,
      register: vi.fn(async () => user),
      logout: vi.fn(),
      retrySession: vi.fn(async () => undefined),
      clearSessionMessage: vi.fn(),
    };
    const actor = userEvent.setup();

    render(
      <AuthContext value={value}>
        <MemoryRouter>
          <LoginPage />
        </MemoryRouter>
      </AuthContext>,
    );

    await actor.type(
      screen.getByLabelText('Correo electrónico'),
      'ana@example.com',
    );
    await actor.type(
      screen.getByLabelText('Contraseña'),
      'frase-ficticia-larga',
    );
    await actor.click(screen.getByRole('button', { name: 'Iniciar sesión' }));

    expect(login).toHaveBeenCalledWith({
      email: 'ana@example.com',
      password: 'frase-ficticia-larga',
    });
  });
});
