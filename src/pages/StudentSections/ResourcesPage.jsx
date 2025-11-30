import React, { useState } from 'react';

function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('articles');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleEnrollment = (course) => {
    if (course.price === 'Free') {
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
  };

  const handlePaymentSuccess = (course) => {
    alert(`Payment successful! You are now enrolled in ${course.title}`);
    setShowPaymentModal(false);
    setSelectedCourse(null);
  };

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
        title: 'Operating System Introduction',
        description: 'Complete introduction to operating systems concepts and fundamentals.',
        duration: '15:30',
        thumbnail: 'https://img.youtube.com/vi/vBURTt97EkA/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=vBURTt97EkA'
      },
      {
        id: 2,
        title: 'Database Management System (DBMS)',
        description: 'Learn DBMS concepts, normalization, and SQL queries.',
        duration: '22:45',
        thumbnail: 'https://img.youtube.com/vi/kBdlM6hNDAE/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=kBdlM6hNDAE'
      },
      {
        id: 3,
        title: 'Computer Networks Basics',
        description: 'Understanding computer networks, protocols, and communication.',
        duration: '18:20',
        thumbnail: 'https://img.youtube.com/vi/VwN91x5i25g/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=VwN91x5i25g'
      },
      {
        id: 4,
        title: 'Data Structures and Algorithms',
        description: 'Complete guide to DSA concepts for competitive programming.',
        duration: '25:15',
        thumbnail: 'https://img.youtube.com/vi/AT14lCXuMKI/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=AT14lCXuMKI'
      },
      {
        id: 5,
        title: 'Software Engineering Principles',
        description: 'Software development lifecycle and engineering practices.',
        duration: '20:30',
        thumbnail: 'https://img.youtube.com/vi/O753uuutqH8/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=O753uuutqH8'
      },
      {
        id: 6,
        title: 'Compiler Design Fundamentals',
        description: 'Learn compiler design, lexical analysis, and parsing.',
        duration: '19:45',
        thumbnail: 'https://img.youtube.com/vi/Qkwj65l_96I/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=Qkwj65l_96I'
      },
      {
        id: 7,
        title: 'Computer Organization & Architecture',
        description: 'CPU organization, memory hierarchy, and computer architecture.',
        duration: '23:10',
        thumbnail: 'https://img.youtube.com/vi/L3jzkw_2XGQ/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=L3jzkw_2XGQ'
      },
      {
        id: 8,
        title: 'Theory of Computation',
        description: 'Automata theory, formal languages, and computational complexity.',
        duration: '21:25',
        thumbnail: 'https://img.youtube.com/vi/58N2N7zJGrQ/maxresdefault.jpg',
        url: 'https://www.youtube.com/watch?v=58N2N7zJGrQ'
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
                <div className="video-thumbnail" onClick={() => window.open(video.url, '_blank')}>
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: '8px 8px 0 0'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                    }}
                  />
                  <div className="placeholder-thumbnail" style={{display: 'none'}}>
                    <i className="fas fa-play"></i>
                  </div>
                  <span className="video-duration">{video.duration}</span>
                </div>
                <div className="video-content">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <button onClick={() => window.open(video.url, '_blank')} className="watch-btn">Watch Now</button>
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
                <button className="enroll-btn" onClick={() => handleEnrollment(course)}>
                  Enroll Now
                </button>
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