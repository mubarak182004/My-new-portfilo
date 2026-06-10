import React from 'react';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { Tag } from 'primereact/tag';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'An interactive, responsive dashboard for managing orders, analytics, inventories, and client histories. Leverages charts and tabular views.',
      tags: ['React', 'PrimeReact', 'Chart.js', 'Context API'],
      category: 'Frontend Development'
    },
    {
      title: 'Real-time Chat App',
      description: 'A responsive chat client supporting multi-room messaging, user avatars, activity feeds, and read-receipt status tracking.',
      tags: ['React', 'WebSocket', 'Node.js', 'CSS Modules'],
      category: 'Full Stack'
    },
    {
      title: 'Developer Portfolio',
      description: 'A modern, high-performance portfolio featuring responsive headers, dark modes, blur backdrops, and animated components.',
      tags: ['React', 'Vite', 'React Router', 'CSS Modules'],
      category: 'Web Design'
    }
  ];

  const headerOfCard = (category) => (
    <div style={{ padding: '1rem 1rem 0 1rem' }}>
      <Tag value={category} severity="info" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.2)' }} />
    </div>
  );

  const footerOfCard = () => (
    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
      <Button label="Code" icon="pi pi-github" className="p-button-outlined p-button-sm" />
      <Button label="Demo" icon="pi pi-external-link" className="p-button-sm" severity="help" />
    </div>
  );

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '1rem',
        background: 'linear-gradient(90deg, #6366F1, #A855F7)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Featured Projects
      </h1>
      <p style={{
        textAlign: 'center',
        color: 'var(--text-color-secondary)',
        marginBottom: '3rem',
        fontSize: '1.1rem'
      }}>
        Explore some of the applications and interface concepts I have designed and built.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2.5rem',
        marginBottom: '4rem'
      }}>
        {projects.map((proj, index) => (
          <Card 
            key={index} 
            title={proj.title} 
            header={headerOfCard(proj.category)}
            footer={footerOfCard()}
            style={{ 
              background: 'var(--surface-card)', 
              border: '1px solid rgba(255, 255, 255, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <p style={{ color: 'var(--text-color-secondary)', lineHeight: '1.6', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              {proj.description}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto' }}>
              {proj.tags.map((tag, tagIndex) => (
                <Tag key={tagIndex} value={tag} style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#cbd5e1' }} />
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
