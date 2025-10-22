import React from 'react';

function Hero() {
  return (
    <div id="Home" className="hero">
      <div>
        <h1>Hello, I'm Yacine Zanoun</h1>
        <p className="title">
          Frontend/Backend Developer | Data Science Enthousiast{' '}
        </p>
        <p>
          {' '}
          I'm a frontend developer passionate about building responsive,
          user-friendly web interfaces using React, CSS, and modern web tools. I
          love turning ideas into interactive experiences.
        </p>
      </div>
      <div>
        <img
          src="https://www.shutterstock.com/image-vector/user-profile-icon-vector-avatar-600nw-2558760599.jpg"
          alt="profilepic"
        />
      </div>
    </div>
  );
}

export default Hero;
