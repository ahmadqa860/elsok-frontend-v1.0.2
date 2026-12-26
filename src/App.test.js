import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Mock the protected route
jest.mock('./protectedRoute', () => ({
  ProtectedRoute: ({ children }) => <div>{children}</div>
}));

// Mock the services
jest.mock('./services/userService', () => ({
  default: {
    hasToken: jest.fn(() => false)
  }
}));

jest.mock('./services/httpService', () => ({
  default: {
    get: jest.fn()
  }
}));

// Mock the components
jest.mock('./components/utils/navbar', () => () => <div>Navbar</div>);
jest.mock('./components/utils/footer', () => () => <div>Footer</div>);
jest.mock('./components/home', () => () => <div>Home</div>);
jest.mock('./components/contactUs', () => () => <div>Contact</div>);
jest.mock('./components/user/signup', () => () => <div>Signup</div>);
jest.mock('./components/user/signin', () => () => <div>Signin</div>);
jest.mock('./components/utils/dashboard', () => () => <div>Dashboard</div>);

describe('App Component', () => {
  test('renders without crashing', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
  });

  test('renders Navbar component', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    expect(screen.getByText('Navbar')).toBeInTheDocument();
  });

  test('renders Footer component', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    expect(screen.getByText('Footer')).toBeInTheDocument();
  });

  test('renders Home component on root path', () => {
    render(
      <BrowserRouter>
        <App />
      </BrowserRouter>
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
  });
});
