import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function EngineeringCoursesPage() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const navigate = useNavigate();

  const engineeringCourses = [
    {
      id: 1,
      title: 'Software Engineering Fundamentals',
      provider: 'PathIQ Engineering',
      duration: '12 weeks',
      level: 'Beginner',
      rating: 4.9,
      price: 'Free',
      description: 'Learn the basics of software development, programming principles, and system design.',
      skills: ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'System Design', 'Testing', 'Version Control']
    },
    {
      id: 2,
      title: 'Mechanical Engineering Design',
      provider: 'PathIQ Engineering',
      duration: '10 weeks',
      level: 'Intermediate',
      rating: 4.7,
      price: '$149',
      description: 'Master mechanical design principles, CAD modeling, and manufacturing processes.',
      skills: ['CAD Design', 'Manufacturing', 'Materials Science', '3D Modeling']
    },
    {
      id: 3,
      title: 'Electrical Circuit Analysis',
      provider: 'PathIQ Engineering',
      duration: '8 weeks',
      level: 'Intermediate',
      rating: 4.8,
      price: '$129',
      description: 'Understand electrical circuits, power systems, and electronic components.',
      skills: ['Circuit Analysis', 'Electronics', 'Power Systems', 'Signal Processing']
    },
    {
      id: 4,
      title: 'Civil Engineering Basics',
      provider: 'PathIQ Engineering',
      duration: '6 weeks',
      level: 'Beginner',
      rating: 4.6,
      price: 'Free',
      description: 'Introduction to structural engineering, construction, and infrastructure design.',
      skills: ['Structural Design', 'Construction', 'Project Planning', 'Safety Standards']
    },
    {
      id: 5,
      title: 'Chemical Process Engineering',
      provider: 'PathIQ Engineering',
      duration: '14 weeks',
      level: 'Advanced',
      rating: 4.9,
      price: '$199',
      description: 'Advanced chemical processes, reactor design, and industrial applications.',
      skills: ['Process Design', 'Chemical Reactions', 'Industrial Safety', 'Optimization']
    },
    {
      id: 6,
      title: 'Programming Languages Mastery',
      provider: 'PathIQ Engineering',
      duration: '20 weeks',
      level: 'Intermediate',
      rating: 4.9,
      price: '$179',
      description: 'Master multiple programming languages and frameworks for modern software development.',
      skills: ['Python', 'JavaScript', 'Java', 'C++', 'TypeScript', 'Go', 'Rust', 'React', 'Angular', 'Vue.js']
    },
    {
      id: 7,
      title: 'Aerospace Engineering Principles',
      provider: 'PathIQ Engineering',
      duration: '16 weeks',
      level: 'Advanced',
      rating: 4.8,
      price: '$249',
      description: 'Aerodynamics, spacecraft design, and propulsion systems fundamentals.',
      skills: ['Aerodynamics', 'Propulsion', 'Flight Mechanics', 'Space Systems']
    }
  ];

  const handleEnroll = (course) => {
    if (!enrolledCourses.includes(course.id)) {
      if (course.price === 'Free') {
        setEnrolledCourses([...enrolledCourses, course.id]);
        alert(`Successfully enrolled in ${course.title}!`);
      } else {
        const confirmed = window.confirm(`Enroll in ${course.title} for ${course.price}?`);
        if (confirmed) {
          const paymentWindow = window.open('', '_blank', 'width=500,height=600');
          paymentWindow.document.write(`
            <html>
              <head><title>Payment - ${course.title}</title></head>
              <body style="font-family: Arial; padding: 20px; background: #f5f5f5;">
                <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">
                  <h2 style="color: #333; margin-bottom: 20px;">Payment for ${course.title}</h2>
                  <p style="color: #666; margin-bottom: 20px;">Amount: <strong>${course.price}</strong></p>
                  <form>
                    <div style="margin: 15px 0;">
                      <label style="display: block; margin-bottom: 5px; font-weight: bold;">Card Number:</label>
                      <input type="text" placeholder="1234 5678 9012 3456" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                    </div>
                    <div style="display: flex; gap: 15px;">
                      <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">Expiry:</label>
                        <input type="text" placeholder="MM/YY" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                      </div>
                      <div style="flex: 1;">
                        <label style="display: block; margin-bottom: 5px; font-weight: bold;">CVV:</label>
                        <input type="text" placeholder="123" style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; box-sizing: border-box;">
                      </div>
                    </div>
                    <button type="button" onclick="alert('Payment Successful! You are now enrolled.'); window.close();" style="width: 100%; background: #28a745; color: white; padding: 15px; border: none; border-radius: 5px; font-size: 16px; font-weight: bold; margin-top: 20px; cursor: pointer;">Pay ${course.price}</button>
                  </form>
                </div>
              </body>
            </html>
          `);
        }
      }
    }
  };

  const isEnrolled = (courseId) => {
    return enrolledCourses.includes(courseId);
  };

  const handleCourseClick = (courseId) => {
    navigate(`/student/engineering/course/${courseId}`);
  };

  return (
    <div className="engineering-courses-page">
      <div className="page-header">
        <h2>Engineering Courses</h2>
        <p>Master engineering fundamentals with our comprehensive course catalog</p>
      </div>

      <div className="courses-stats">
        <div className="stat-item">
          <i className="fas fa-graduation-cap"></i>
          <div>
            <h3>{engineeringCourses.length}</h3>
            <p>Available Courses</p>
          </div>
        </div>
        <div className="stat-item">
          <i className="fas fa-users"></i>
          <div>
            <h3>2,500+</h3>
            <p>Students Enrolled</p>
          </div>
        </div>
        <div className="stat-item">
          <i className="fas fa-certificate"></i>
          <div>
            <h3>95%</h3>
            <p>Completion Rate</p>
          </div>
        </div>
      </div>

      <div className="courses-grid">
        {engineeringCourses.map(course => (
          <div key={course.id} className="engineering-course-card" onClick={() => handleCourseClick(course.id)} style={{cursor: 'pointer'}}>
            <div className="course-header">
              <div className="course-level">{course.level}</div>
              <div className="course-price">{course.price}</div>
            </div>
            
            <div className="course-content">
              <h3>{course.title}</h3>
              <p className="course-provider">by {course.provider}</p>
              <p className="course-description">{course.description}</p>
              
              <div className="course-meta">
                <div className="meta-item">
                  <i className="fas fa-clock"></i>
                  <span>{course.duration}</span>
                </div>
                <div className="meta-item">
                  <i className="fas fa-star"></i>
                  <span>{course.rating}</span>
                </div>
              </div>

              <div className="skills-section">
                <h4>What you'll learn:</h4>
                <div className="skills-list">
                  {course.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>

              <button 
                className={`enroll-btn ${isEnrolled(course.id) ? 'enrolled' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEnroll(course);
                }}
                disabled={isEnrolled(course.id)}
              >
                {isEnrolled(course.id) ? 'Enrolled ✓' : 'Enroll Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {enrolledCourses.length > 0 && (
        <div className="enrolled-section">
          <h3>My Enrolled Courses ({enrolledCourses.length})</h3>
          <div className="enrolled-list">
            {enrolledCourses.map(courseId => {
              const course = engineeringCourses.find(c => c.id === courseId);
              return (
                <div key={courseId} className="enrolled-item">
                  <i className="fas fa-play-circle"></i>
                  <span>{course.title}</span>
                  <button className="continue-btn">Continue Learning</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default EngineeringCoursesPage;