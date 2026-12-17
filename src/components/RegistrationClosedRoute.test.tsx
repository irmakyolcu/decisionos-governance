import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RegistrationClosedRoute } from './RegistrationClosedRoute';

describe('closed registration routes', () => {
  it('redirects a direct registration entry to the existing-user sign-in page', async () => {
    render(
      <MemoryRouter initialEntries={['/signup']}>
        <Routes>
          <Route path="/signup" element={<RegistrationClosedRoute />} />
          <Route path="/auth" element={<div>Existing user sign in</div>} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText('Existing user sign in')).toBeInTheDocument();
  });
});
