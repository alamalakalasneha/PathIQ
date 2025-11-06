import React, { useState } from 'react';

function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('articles');

  const resources = {
    articles: [
      {
        id: 1,
        title: 'How to Choose the Right Career Path',
        description: 'A comprehensive guide to making informed career decisions.',
        readTime: '8 min read',
        category: 'Career Planning',
        url: '#'
      },
      {
        id: 2,
        title: 'Building Essential Workplace Skills',
        description: 'Develop the skills employers are looking for in today\'s market.',
        readTime: '12 min read',
        category: 'Skill Development',
        url: '#'
      },
      {
        id: 3,
        title: 'Networking for Career Success',
        description: 'Learn how to build professional relationships that advance your career.',
        readTime: '10 min read',
        category: 'Professional Development',
        url: '#'
      }
    ],
    videos: [
      {
        id: 1,
        title: 'Career Assessment Deep Dive',
        description: 'Understanding your assessment results and what they mean.',
        duration: '15:30',
        thumbnail: '/api/placeholder/300/200',
        url: '#'
      },
      {
        id: 2,
        title: 'Interview Preparation Masterclass',
        description: 'Tips and strategies for acing your job interviews.',
        duration: '22:45',
        thumbnail: '/api/placeholder/300/200',
        url: '#'
      }
    ],
    tools: [
      {
        id: 1,
        title: 'Resume Builder',
        description: 'Create a professional resume tailored to your career goals.',
        icon: 'fas fa-file-alt',
        url: '#'
      },
      {
        id: 2,
        title: 'Salary Calculator',
        description: 'Research salary ranges for different positions and locations.',
        icon: 'fas fa-calculator',
        url: '#'
      },
      {
        id: 3,
        title: 'Skill Assessment',
        description: 'Evaluate your current skills and identify areas for improvement.',
        icon: 'fas fa-chart-bar',
        url: '#'
      }
    ],
    courses: [
      {
        id: 1,
        title: 'Introduction to Data Science',
        provider: 'PathIQ Academy',
        duration: '6 weeks',
        level: 'Beginner',
        rating: 4.8,
        price: 'Free',
        url: '#'
      },
      {
        id: 2,
        title: 'Digital Marketing Fundamentals',
        provider: 'PathIQ Academy',
        duration: '4 weeks',
        level: 'Beginner',
        rating: 4.6,
        price: '$49',
        url: '#'
      },
      {
        id: 3,
        title: 'Project Management Essentials',
        provider: 'PathIQ Academy',
        duration: '8 weeks',
        level: 'Intermediate',
        rating: 4.9,
        price: '$99',
        url: '#'
      },
      {
        id: 4,
        title: 'Software Engineering Fundamentals',
        provider: 'PathIQ Engineering',
        duration: '12 weeks',
        level: 'Beginner',
        rating: 4.9,
        price: 'Free',
        url: '#'
      },
      {
        id: 5,
        title: 'Mechanical Engineering Design',
        provider: 'PathIQ Engineering',
        duration: '10 weeks',
        level: 'Intermediate',
        rating: 4.7,
        price: '$149',
        url: '#'
      },
      {
        id: 6,
        title: 'Electrical Circuit Analysis',
        provider: 'PathIQ Engineering',
        duration: '8 weeks',
        level: 'Intermediate',
        rating: 4.8,
        price: '$129',
        url: '#'
      },
      {
        id: 7,
        title: 'Civil Engineering Basics',
        provider: 'PathIQ Engineering',
        duration: '6 weeks',
        level: 'Beginner',
        rating: 4.6,
        price: 'Free',
        url: '#'
      },
      {
        id: 8,
        title: 'Chemical Process Engineering',
        provider: 'PathIQ Engineering',
        duration: '14 weeks',
        level: 'Advanced',
        rating: 4.9,
        price: '$199',
        url: '#'
      },
      {
        id: 9,
        title: 'Aerospace Engineering Principles',
        provider: 'PathIQ Engineering',
        duration: '16 weeks',
        level: 'Advanced',
        rating: 4.8,
        price: '$249',
        url: '#'
      }
    ]
  };

  const categories = [
    { id: 'articles', label: 'Articles', icon: 'fas fa-newspaper' },
    { id: 'videos', label: 'Videos', icon: 'fas fa-play-circle' },
    { id: 'tools', label: 'Tools', icon: 'fas fa-tools' },
    { id: 'courses', label: 'Courses', icon: 'fas fa-graduation-cap' }
  ];

  const renderContent = () => {
    switch (activeCategory) {
      case 'articles':
        return (
          <div className="articles-grid">
            {resources.articles.map(article => (
              <div key={article.id} className="article-card">
                <div className="article-category">{article.category}</div>
                <h3>{article.title}</h3>
                <p>{article.description}</p>
                <div className="article-meta">
                  <span className="read-time">
                    <i className="fas fa-clock"></i>
                    {article.readTime}
                  </span>
                  <a href={article.url} className="read-more">Read More</a>
                </div>
              </div>
            ))}
          </div>
        );

      case 'videos':
        return (
          <div className="videos-grid">
            {resources.videos.map(video => (
              <div key={video.id} className="video-card">
                <div className="video-thumbnail">
                  <div className="placeholder-thumbnail">
                    <i className="fas fa-play"></i>
                  </div>
                  <span className="video-duration">{video.duration}</span>
                </div>
                <div className="video-content">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <button className="watch-btn">Watch Now</button>
                </div>
              </div>
            ))}
          </div>
        );

      case 'tools':
        return (
          <div className="tools-grid">
            {resources.tools.map(tool => (
              <div key={tool.id} className="tool-card">
                <div className="tool-icon">
                  <i className={tool.icon}></i>
                </div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
                <button className="use-tool-btn">Use Tool</button>
              </div>
            ))}
          </div>
        );

      case 'courses':
        return (
          <div className="courses-grid">
            {resources.courses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-header">
                  <div className="course-level">{course.level}</div>
                  <div className="course-price">{course.price}</div>
                </div>
                <h3>{course.title}</h3>
                <p className="course-provider">by {course.provider}</p>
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
                <button className="enroll-btn">Enroll Now</button>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="resources-page">
      <div className="page-header">
        <h2>Learning Resources</h2>
        <p>Enhance your skills and knowledge with our curated resources</p>
      </div>

      <div className="resources-navigation">
        {categories.map(category => (
          <button
            key={category.id}
            className={`nav-btn ${activeCategory === category.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.id)}
          >
            <i className={category.icon}></i>
            <span>{category.label}</span>
          </button>
        ))}
      </div>

      <div className="resources-content">
        {renderContent()}
      </div>

      <div className="resources-cta">
        <div className="cta-content">
          <h3>Need Personalized Guidance?</h3>
          <p>Schedule a one-on-one career counseling session with our experts</p>
          <button className="cta-btn">Book Session</button>
        </div>
      </div>
    </div>
  );
}

export default ResourcesPage;