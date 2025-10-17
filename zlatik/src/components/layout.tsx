// src/components/Layout.jsx

import { Outlet } from 'react-router-dom';
import Header from './header/Header.tsx';
import Footer from './footer/Footer.tsx';
import './layout.css';

const Layout = () => {
  return (
    <div className="app-container">
      <Header />
      <main className="content-area">
        {/* The Outlet component renders the content of the current nested route (HomePage or ContactPage) */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;