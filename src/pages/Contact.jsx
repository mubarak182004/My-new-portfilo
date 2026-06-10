import React, { useState } from 'react';
import { Card } from 'primereact/card';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import { Button } from 'primereact/button';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ padding: '2rem 1rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{
        fontSize: '2.5rem',
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: '1rem',
        background: 'linear-gradient(90deg, #6366F1, #A855F7)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>
        Contact Us
      </h1>
      <p style={{
        textAlign: 'center',
        color: 'var(--text-color-secondary)',
        marginBottom: '3rem',
        fontSize: '1.1rem'
      }}>
        Have a project idea, question, or want to collaborate? Drop a message below!
      </p>

      <Card style={{ background: 'var(--surface-card)', border: '1px solid rgba(255, 255, 255, 0.05)', padding: '1rem' }}>
        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <i className="pi pi-check-circle" style={{ fontSize: '3rem', color: '#10B981', marginBottom: '1rem' }}></i>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>Message Sent!</h2>
            <p style={{ color: 'var(--text-color-secondary)' }}>Thank you for reaching out. I'll get back to you shortly.</p>
            <Button label="Send another message" className="p-button-text p-button-sm mt-3" onClick={() => { setFormData({ name: '', email: '', message: '' }); setSubmitted(false); }} />
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="name" style={{ fontWeight: '500' }}>Name</label>
              <InputText 
                id="name" 
                value={formData.name} 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
                placeholder="John Doe"
                required
                className="w-full"
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="email" style={{ fontWeight: '500' }}>Email Address</label>
              <InputText 
                id="email" 
                type="email"
                value={formData.email} 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
                placeholder="john@example.com"
                required
                className="w-full"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label htmlFor="message" style={{ fontWeight: '500' }}>Message</label>
              <InputTextarea 
                id="message" 
                value={formData.message} 
                onChange={(e) => setFormData({ ...formData, message: e.target.value })} 
                placeholder="Tell me about your project..."
                rows={5} 
                autoResize 
                required
                className="w-full"
              />
            </div>

            <Button type="submit" label="Send Message" icon="pi pi-send" severity="help" className="w-full" style={{ marginTop: '0.5rem' }} />
          </form>
        )}
      </Card>
    </div>
  );
}
