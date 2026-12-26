import React from 'react';
import { render, screen } from '@testing-library/react';
import Home from './home';

// Mock the child components
jest.mock('./CarouselContainer', () => () => <div>Carousel</div>);
jest.mock('./utils/category-area', () => () => <div>CategoryArea</div>);
jest.mock('./utils/offer-area', () => () => <div>OfferArea</div>);
jest.mock('./utils/amazonArea', () => () => <div>AmazonArea</div>);

// Mock the services
jest.mock('../services/httpService', () => ({
  default: {
    get: jest.fn()
  }
}));

describe('Home Component', () => {
  test('renders without crashing', () => {
    render(<Home />);
  });

  test('renders CarouselContainer component', () => {
    render(<Home />);
    expect(screen.getByText('Carousel')).toBeInTheDocument();
  });

  test('renders CategoryArea component', () => {
    render(<Home />);
    expect(screen.getByText('CategoryArea')).toBeInTheDocument();
  });

  test('renders OfferArea component', () => {
    render(<Home />);
    expect(screen.getByText('OfferArea')).toBeInTheDocument();
  });

  test('renders AmazonArea component', () => {
    render(<Home />);
    expect(screen.getByText('AmazonArea')).toBeInTheDocument();
  });

  test('renders container structure', () => {
    const { container } = render(<Home />);
    expect(container.querySelector('.container-flued')).toBeInTheDocument();
  });
});
