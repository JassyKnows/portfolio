import React from 'react';

function Projects() {
  const projects = [
    {
      title: 'Portfolio Website',
      description: 'A responsive portfolio built with React and CSS.',
      link: 'https://your-portfolio-link.com',
    },
    {
      title: 'Weather App',
      description: 'Uses OpenWeatherMap API to display current weather.',
      link: 'https://weather-app-link.com',
    },
    {
      title: 'Todo App',
      description: 'A simple task manager using React and localStorage.',
      link: 'https://todo-app-link.com',
    },
  ];
  return (
    <div id="Projects">
      <section className="projects-section" id="projects">
        <h1 className="projects">Projects</h1>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link}>View Project</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;
