import React from 'react';

function Skills() {
  const skills = [
    'JavaScript',
    'React',
    'CSS',
    'HTML',
    'Node.js',
    'Python',
    'Git',
    'REST APIs',
  ];
  return (
    <div>
      <section id="Skills" className="skills-section">
        <h1 className="projects">Skills</h1>
        <ul className="skills-list">
          {skills.map((skill, index) => (
            <li key={index} className="skill-item">
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Skills;
