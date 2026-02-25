import React from 'react';
import { blogPosts } from '../data/mockData';

const Blog: React.FC = () => {
  return (
    <section id="blog" style={{ backgroundColor: 'var(--accent-color)' }}>
      <div className="container">
        <h2 style={{ textAlign: 'center' }}>Latest from the Blog</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {blogPosts.map(post => (
            <article key={post.id} style={{
              backgroundColor: 'var(--card-bg)',
              padding: '2rem',
              borderRadius: '0.75rem'
            }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--secondary-color)' }}>{post.date}</span>
              <h3 style={{ margin: '0.5rem 0 1rem' }}>{post.title}</h3>
              <p style={{ color: 'var(--secondary-color)', marginBottom: '1.5rem' }}>{post.excerpt}</p>
              <a href={post.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600 }}>Read More →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
