import React from 'react';
import './About.css';

const About: React.FC = () => {
  const skillHighlights = [
    'Web Development',
    'UI/UX Design',
    'Adobe Illustrator',
    'Adobe Photoshop',
    'Quality Control',
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            I am an Information Technology graduate with hands-on experience in web development, graphic design, and UI/UX through academic projects and On-the-Job Training (OJT).
          </p>
          <p>
            As a Design Associate and Quality Control staff member, I created customer-requested mockups and reviewed designs for accuracy and quality. I use Adobe Illustrator and Photoshop to bring ideas to life with creativity and attention to detail.
          </p>
          <p>
            I am hardworking, adaptable, and collaborative, with a strong focus on communication and continuous growth.
          </p>
        </div>
        <ul className="about-highlights" aria-label="Skill highlights">
          {skillHighlights.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
