import React from 'react';
import { Card } from 'primereact/card';
import { ProgressBar } from 'primereact/progressbar';
import { Chip } from 'primereact/chip';

export default function Skills() {
  const technicalSkills = [
    { name: 'React.js & Hooks', level: 90 },
    { name: 'JavaScript (ES6+)', level: 95 },
    { name: 'PrimeReact UI Suite', level: 85 },
    { name: 'CSS Modules & Less/Sass', level: 80 },
    { name: 'Node.js & Express', level: 75 },
    { name: 'TypeScript', level: 70 },
  ];

  const technologies = [
    'Git & GitHub', 'REST APIs', 'Vite & Webpack', 'Responsive Web Design', 
    'Figma & UI Design', 'SEO Optimization', 'CI/CD Pipelines', 'State Management (Redux/Zustand)'
  ];

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '1rem',
        background: 'linear-gradient(90deg, #6366F1, #A855F7)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Professional Skills
      </h1>
      <p style={{
        textAlign: 'center',
        color: 'var(--text-color-secondary)',
        marginBottom: '3rem',
        fontSize: '1.1rem'
      }}>
        My proficiency in different technologies, programming languages, and engineering concepts.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        {/* Core Expertise Card */}
        <Card title="Core Core Technical Skills" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {technicalSkills.map((skill, index) => (
              <div key={index}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontWeight: '500' }}>
                  <span>{skill.name}</span>
                  <span style={{ color: '#6366F1' }}>{skill.level}%</span>
                </div>
                <ProgressBar value={skill.level} showValue={false} style={{ height: '8px', borderRadius: '4px' }} />
              </div>
            ))}
          </div>
        </Card>

        {/* Other Tools / Libraries Card */}
        <Card title="Tools & Frameworks" style={{ background: 'var(--surface-card)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <p style={{ color: 'var(--text-color-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
            Familiar toolkits, architectural principles, and additional workflows I employ daily:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {technologies.map((tech, index) => (
              <Chip key={index} label={tech} style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#a5b4fc', border: '1px solid rgba(99, 102, 241, 0.2)' }} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
