import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

type FormStatus = {
  kind: 'success' | 'error';
  message: string;
};

const Contact: React.FC = () => {
  const [isSending, setIsSending] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus({
        kind: 'error',
        message: 'The contact form is not configured yet. To email Carla directly, click her email address in Contact Information.',
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setIsSending(true);
    setFormStatus(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          message,
        },
        { publicKey },
      );

      form.reset();
      setFormStatus({ kind: 'success', message: 'Your message was sent to Carla. Thank you for reaching out!' });
    } catch (error) {
      console.error('EmailJS failed to send the contact form:', error);
      setFormStatus({
        kind: 'error',
        message: "Your message could not be sent. Please try again or click Carla's email address in Contact Information to email her directly.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Get In Touch</h2>
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>Feel free to reach out for collaborations or just to say hi!</p>
            <ul className="info-list">
              <li>
                <strong>Email:</strong>{' '}
                <a
                  href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=nuevo.carla4%40gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  nuevo.carla4@gmail.com
                </a>
              </li>
              <li>
                <strong>LinkedIn:</strong>{' '}
                <a
                  href="https://www.linkedin.com/in/carla-hacuman-ba035b384"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  linkedin.com/in/carla-hacuman-ba035b384
                </a>
              </li>
              <li>
                <strong>Location:</strong> Cebu City, Cebu, Philippines
              </li>
            </ul>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" placeholder="Your Name" autoComplete="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" placeholder="Your Email" autoComplete="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows={5} placeholder="Your Message" required></textarea>
            </div>
            <button type="submit" className="btn" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
            {formStatus && (
              <p className="contact-form-status" data-status={formStatus.kind} role={formStatus.kind === 'error' ? 'alert' : 'status'}>
                {formStatus.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
