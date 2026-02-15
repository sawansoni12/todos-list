import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-container">
      <div className="about-card">

        <h1 className="about-heading">
          Hello, I'm <span className="name-highlight">Sawan Soni</span>
        </h1>

        <p className="about-subtitle">
          Frontend Web Developer | B.Tech Student, Engineering College Bikaner
        </p>

        <p className="about-text">
          I am a passionate frontend developer currently pursuing my B.Tech 
          from Engineering College Bikaner. I enjoy building clean, 
          responsive, and user-friendly web applications that provide 
          meaningful user experiences.
        </p>

        <p className="about-text">
          This Todo List project was created to strengthen my understanding 
          of React fundamentals including state management, component 
          architecture, routing, and dark mode implementation.
        </p>

        <p className="about-text">
          My goal is to continuously improve as a developer by writing 
          maintainable code, designing intuitive interfaces, and learning 
          modern technologies that enhance productivity and performance.
        </p>

        <div className="about-footer">
          Building modern web experiences — one project at a time.
        </div>

      </div>
    </div>
  );
}