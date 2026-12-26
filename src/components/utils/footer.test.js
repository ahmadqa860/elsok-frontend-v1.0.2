import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Footer from './footer';

// Mock images
jest.mock('../../img/core-img/play-store.png', () => 'play-store.png');
jest.mock('../../img/core-img/app-store.png', () => 'app-store.png');

describe('Footer Component', () => {
  test('renders without crashing', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
  });

  test('renders contact information', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText('تواصل معنا')).toBeInTheDocument();
    expect(screen.getByText('حيفا')).toBeInTheDocument();
    expect(screen.getByText('052-2264702')).toBeInTheDocument();
    expect(screen.getByText('elsok.group@gmail.com')).toBeInTheDocument();
  });

  test('renders market categories links', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText('لدينا بالسوق')).toBeInTheDocument();
    expect(screen.getByText('الرئيسية')).toBeInTheDocument();
    expect(screen.getByText('سيارات')).toBeInTheDocument();
    expect(screen.getByText('الألكترونيات')).toBeInTheDocument();
    expect(screen.getByText('عقارات')).toBeInTheDocument();
    expect(screen.getByText('الجوالات')).toBeInTheDocument();
  });

  test('renders about section', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText('عن السوق')).toBeInTheDocument();
    expect(screen.getByText('ما هو السوق؟')).toBeInTheDocument();
    expect(screen.getByText('كيف أستخدم الموقع؟')).toBeInTheDocument();
  });

  test('renders help section', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText('مساعدة')).toBeInTheDocument();
    expect(screen.getByText('اتصل بنا')).toBeInTheDocument();
    expect(screen.getByText('اتفاقية الاستخدام')).toBeInTheDocument();
    expect(screen.getByText('سياسة الخصوصية')).toBeInTheDocument();
  });

  test('renders app download section', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText('قريبا سيتم تحميل التطبيق')).toBeInTheDocument();
  });

  test('renders copyright information', () => {
    render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    expect(screen.getByText(/Made with/i)).toBeInTheDocument();
    expect(screen.getByText('ELSOK TEAM')).toBeInTheDocument();
  });

  test('renders social media section', () => {
    const { container } = render(
      <BrowserRouter>
        <Footer />
      </BrowserRouter>
    );
    const socialArea = container.querySelector('.footer_social_area');
    expect(socialArea).toBeInTheDocument();
  });
});
