import React from 'react';
import './Projects.css';
import infarmImage from '../../assets/infarm.jpg';
import jobMatchingImage from '../../assets/job-matching.jpg';
import emailMarketingImage from '../../assets/email-marketing.jpg';
import coachingImage from '../../assets/coaching.jpg';
import subdivisionImage from '../../assets/subdivision.jpg';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Infarm',
      type: 'Capstone Project',
      description: 'An innovative agricultural platform designed to streamline farm management and monitoring, developed as a final year capstone project.',
      tech: ['React', 'Web Systems', 'UI/UX'],
      image: infarmImage,
    },
    {
      id: 2,
      title: 'Job Matching Platform',
      type: 'Internship Project',
      description: 'Developed a sophisticated job matching interface to connect job seekers with potential employers efficiently.',
      tech: ['Frontend Development', 'API Integration', 'UI Components'],
      image: jobMatchingImage,
    },
    {
      id: 3,
      title: 'Email Marketing Web Application',
      type: 'Internship Project',
      description: 'Created a user-friendly web application for managing and executing email marketing campaigns, focusing on dashboard usability.',
      tech: ['React', 'Dashboard Design', 'Email Systems'],
      image: emailMarketingImage,
    },
    {
      id: 4,
      title: 'Coaching Management Website',
      type: 'Internship Project',
      description: 'A dedicated platform for managing coaching schedules, client progress, and communication during my internship.',
      tech: ['Web Development', 'Management Tools', 'UI/UX'],
      image: coachingImage,
    },
    {
      id: 5,
      title: 'Subdivision Booking System',
      type: 'School Project',
      description: 'A comprehensive booking and management system for subdivision lots and amenities, developed as a key academic project.',
      tech: ['System Design', 'Frontend Development', 'Database'],
      image: subdivisionImage,
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-placeholder">
                <img
                  className="project-image"
                  src={project.image}
                  alt={`${project.title} project`}
                />
                <span className="project-type">{project.type}</span>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
