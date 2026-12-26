import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './navbar';

// Mock the services
jest.mock('../../services/httpService', () => ({
  default: {
    get: jest.fn(() => Promise.resolve({ data: [] }))
  }
}));

jest.mock('../../services/userService', () => ({
  logout: jest.fn()
}));

// Mock images
jest.mock('../../img/core-img/elsok-logo.svg', () => 'elsok-logo.svg');
jest.mock('../../img/core-img/dashboard.png', () => 'dashboard.png');

describe('Navbar Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders without crashing', () => {
    render(
      <BrowserRouter>
        <Navbar user={null} />
      </BrowserRouter>
    );
  });

  test('renders home link', () => {
    render(
      <BrowserRouter>
        <Navbar user={null} />
      </BrowserRouter>
    );
    expect(screen.getByText('الرئيسية')).toBeInTheDocument();
  });

  test('renders contact link', () => {
    render(
      <BrowserRouter>
        <Navbar user={null} />
      </BrowserRouter>
    );
    expect(screen.getByText('تواصل معنا')).toBeInTheDocument();
  });

  test('shows login link when user is not logged in', () => {
    render(
      <BrowserRouter>
        <Navbar user={null} />
      </BrowserRouter>
    );
    expect(screen.getByText('تسجيل الدخول')).toBeInTheDocument();
  });

  test('shows user menu when user is logged in', () => {
    const mockUser = { name: 'Test User' };
    render(
      <BrowserRouter>
        <Navbar user={mockUser} />
      </BrowserRouter>
    );
    expect(screen.getByText('اهلا')).toBeInTheDocument();
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('الحساب الخاص')).toBeInTheDocument();
    expect(screen.getByText('أضف منتج')).toBeInTheDocument();
    expect(screen.getByText('الخروج')).toBeInTheDocument();
  });

  test('does not show login link when user is logged in', () => {
    const mockUser = { name: 'Test User' };
    render(
      <BrowserRouter>
        <Navbar user={mockUser} />
      </BrowserRouter>
    );
    expect(screen.queryByText('تسجيل الدخول')).not.toBeInTheDocument();
  });
});
