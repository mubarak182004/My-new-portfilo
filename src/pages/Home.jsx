import React from 'react';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

export default function Home() {
  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Hero Section */}
      <div style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '3rem 1rem',
        borderRadius: '16px',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(10px)',
        marginBottom: '4rem'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          background: 'linear-gradient(90deg, #6366F1, #A855F7)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1.5rem',
          letterSpacing: '-0.025em'
        }}>
          Hi, I'm a Creative Developer
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: 'var(--text-color-secondary, #94A3B8)',
          maxWidth: '600px',
          lineHeight: '1.75',
          marginBottom: '2.5rem'
        }}>
          Crafting pixel-perfect, high-performance, and responsive web experiences. Welcome to my professional portfolio space.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button label="Explore Projects" icon="pi pi-briefcase" severity="help" raised rounded />
          <Button label="Contact Me" icon="pi pi-envelope" severity="secondary" outlined rounded />
        </div>
      </div>

      {/* Grid Section */}
      <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '2rem', textAlign: 'center' }}>
        What I Focus On
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginBottom: '6rem'
      }}>
        <Card title="Modern Frontend" subTitle="Dynamic Interfaces" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ lineHeight: '1.6', color: 'var(--text-color-secondary)' }}>
            Building rich application interfaces using React, PrimeReact, and modern state management. Focused on fluid animations and responsive layouts.
          </p>
        </Card>
        <Card title="UI/UX Engineering" subTitle="Pixel Perfect Designs" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ lineHeight: '1.6', color: 'var(--text-color-secondary)' }}>
            Bridging the gap between style and code. Using micro-animations, structured spacing systems, and consistent typography.
          </p>
        </Card>
        <Card title="Performance Tuning" subTitle="Fast Response Times" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ lineHeight: '1.6', color: 'var(--text-color-secondary)' }}>
            Optimizing render cycles, component structure, asset delivery, and SEO performance for maximum load speeds.
          </p>
        </Card>
      </div>
    </div>
  );
}
