import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const courses = {
    1: {
      title: 'Software Engineering Fundamentals',
      provider: 'PathIQ Engineering',
      duration: '12 weeks',
      level: 'Beginner',
      rating: 4.9,
      price: 'Free',
      description: 'Learn the basics of software development, programming principles, and system design.',
      skills: ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'System Design', 'Testing', 'Version Control'],
      modules: ['Introduction to Programming', 'Data Structures', 'Algorithms', 'Web Development', 'Database Design', 'Testing & Debugging']
    },
    2: {
      title: 'Mechanical Engineering Design',
      provider: 'PathIQ Engineering',
      duration: '10 weeks',
      level: 'Intermediate',
      rating: 4.7,
      price: '$149',
      description: 'Master mechanical design principles, CAD modeling, and manufacturing processes.',
      skills: ['CAD Design', 'Manufacturing', 'Materials Science', '3D Modeling'],
      modules: ['Engineering Drawing', 'CAD Software', 'Material Properties', 'Manufacturing Processes', 'Quality Control']
    },
    3: {
      title: 'Electrical Circuit Analysis',
      provider: 'PathIQ Engineering',
      duration: '8 weeks',
      level: 'Intermediate',
      rating: 4.8,
      price: '$129',
      description: 'Understand electrical circuits, power systems, and electronic components.',
      skills: ['Circuit Analysis', 'Electronics', 'Power Systems', 'Signal Processing'],
      modules: ['Basic Circuits', 'AC/DC Analysis', 'Power Systems', 'Digital Electronics', 'Signal Processing']
    },
    4: {
      title: 'Civil Engineering Basics',
      provider: 'PathIQ Engineering',
      duration: '6 weeks',
      level: 'Beginner',
      rating: 4.6,
      price: 'Free',
      description: 'Introduction to structural engineering, construction, and infrastructure design.',
      skills: ['Structural Design', 'Construction', 'Project Planning', 'Safety Standards'],
      modules: ['Structural Analysis', 'Construction Materials', 'Project Management', 'Safety Protocols']
    },
    5: {
      title: 'Chemical Process Engineering',
      provider: 'PathIQ Engineering',
      duration: '14 weeks',
      level: 'Advanced',
      rating: 4.9,
      price: '$199',
      description: 'Advanced chemical processes, reactor design, and industrial applications.',
      skills: ['Process Design', 'Chemical Reactions', 'Industrial Safety', 'Optimization'],
      modules: ['Chemical Kinetics', 'Reactor Design', 'Process Control', 'Safety Systems', 'Optimization']
    },
    6: {
      title: 'Programming Languages Mastery',
      provider: 'PathIQ Engineering',
      duration: '20 weeks',
      level: 'Intermediate',
      rating: 4.9,
      price: '$179',
      description: 'Master multiple programming languages and frameworks for modern software development.',
      skills: ['Python', 'JavaScript', 'Java', 'C++', 'TypeScript', 'Go', 'Rust', 'React', 'Angular', 'Vue.js'],
      modules: ['Python Fundamentals', 'JavaScript & Frameworks', 'Java Development', 'C++ Programming', 'Modern Web Development', 'Backend Development']
    },
    7: {
      title: 'Aerospace Engineering Principles',
      provider: 'PathIQ Engineering',
      duration: '16 weeks',
      level: 'Advanced',
      rating: 4.8,
      price: '$249',
      description: 'Aerodynamics, spacecraft design, and propulsion systems fundamentals.',
      skills: ['Aerodynamics', 'Propulsion', 'Flight Mechanics', 'Space Systems'],
      modules: ['Aerodynamics', 'Propulsion Systems', 'Flight Dynamics', 'Spacecraft Design', 'Mission Planning']
    }
  };

  const course = courses[courseId];

  if (!course) {
    return (
      <div className="course-detail-page">
        <button onClick={() => navigate('/student/engineering')} className="back-btn">
          ← Back to Courses
        </button>
        <div className="error-message">Course not found</div>
      </div>
    );
  }

  return (
    <div className="course-detail-page">
      <button onClick={() => navigate('/student/engineering')} className="back-btn">
        ← Back to Courses
      </button>
      
      <div className="course-detail-header">
        <h1>{course.title}</h1>
        <p className="provider">by {course.provider}</p>
        <div className="course-meta">
          <span className="level">{course.level}</span>
          <span className="duration">{course.duration}</span>
          <span className="rating">★ {course.rating}</span>
          <span className="price">{course.price}</span>
        </div>
      </div>

      <div className="course-detail-content">
        <div className="description-section">
          <h3>Course Description</h3>
          <p>{course.description}</p>
        </div>

        <div className="skills-section">
          <h3>Skills You'll Learn</h3>
          <div className="skills-grid">
            {course.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>

        <div className="modules-section">
          <h3>Course Modules</h3>
          <div className="modules-list">
            {course.modules.map((module, index) => (
              <div key={index} className="module-item">
                <span className="module-number">{index + 1}</span>
                <span className="module-title">{module}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="enroll-section">
          <button className="enroll-btn-large">Enroll Now - {course.price}</button>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailPage;