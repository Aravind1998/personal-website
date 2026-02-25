import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import Contact from './components/Contact';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Portfolio />
        <Blog />
        <Contact />
      </main>
      <footer style={{
        padding: '3rem 0',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
        color: 'var(--secondary-color)'
      }}>
        <div className="container">
          <p>© {new Date().getFullYear()} Aravind. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default App;
