import React from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" style={{ paddingTop: '8rem', textAlign: 'center' }}>
      <div className="container">
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800 }}>Hi, I'm <span style={{ color: 'var(--primary-color)' }}>Aravind</span></h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--secondary-color)', maxWidth: '600px', margin: '0 auto 2rem' }}>
          A passionate software engineer specializing in building modern web applications with React, TypeScript, and Node.js.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
          <a href="#" className="btn btn-primary">View My Work</a>
          <a href="#" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Download size={18} /> Download Resume
          </a>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-color)' }}><Github size={24} /></a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-color)' }}><Linkedin size={24} /></a>
          <a href="mailto:hello@example.com" style={{ color: 'var(--text-color)' }}><Mail size={24} /></a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
