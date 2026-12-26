import React from 'react';
import './Experience.css';

type ExperienceEntry = {
  company?: string;
  position: string;
  period?: string;
  description: string;
};

const Experience: React.FC = () => {
  const experiences: ExperienceEntry[] = [
    {
      company: 'Confidential (Under NDA)',
      position: 'Frontend Developer Intern',
      period: 'Jan - Apr 2026',
      description: 'Developed and maintained reusable UI components for a large-scale web platform, focusing on performance and scalability. Improved dashboard interface and usability through user-centric design principles. Collaborated with backend developers to integrate RESTful APIs and ensured a seamless, responsive experience across all devices and browsers.',
    },
    {
      position: 'Seasonal Design Associate & Quality Control',
      period: 'Oct - Dec 2026',
      description: 'Started as a Design Associate, creating mockup designs based on customer requests. Later transitioned to Quality Control, where I was responsible for reviewing and checking designs before they were sent to customers. This experience helped me develop a strong eye for detail, improve my creativity, and ensure that every design met the required standards and quality expectations.',
    },
  ];

  return (
    <section id="experience" className="experience bg-alt">
      <div className="container">
        <h2>Work Experience</h2>
        <div className="experience-list">
          {experiences.map((exp) => (
            <div key={exp.position} className="experience-item">
              <div className="exp-header">
                <h3>{exp.position}</h3>
                {exp.period && <span className="period">{exp.period}</span>}
              </div>
              {exp.company && <h4 className="company">{exp.company}</h4>}
              <p className="exp-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
