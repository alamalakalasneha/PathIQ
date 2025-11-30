# PathIQ - Career Assessment Platform

A comprehensive React-based career assessment platform that helps users discover their ideal career paths through personality tests, skills evaluations, and personalized recommendations.

## 🚀 Features

### Core Functionality
- **Multi-type Assessments**: Personality, Skills, Interests, and Values assessments
- **Real-time Quizzes**: Interactive quizzes with timer and progress tracking
- **Career Matching**: AI-powered career recommendations based on assessment results
- **Progress Tracking**: Detailed analytics and performance history
- **Resource Library**: Articles, videos, tools, and courses for career development

### Technical Features
- **React Hooks**: Extensive use of useState, useEffect, useContext, and custom hooks
- **State Management**: Context API with useReducer for complex state management
- **Routing**: React Router v7 with protected routes and navigation
- **API Integration**: Axios for external data fetching with error handling
- **Data Persistence**: Local Storage and Session Storage for user data
- **Responsive Design**: Mobile-first responsive UI with modern CSS
- **Performance**: Optimized components with lazy loading and memoization

## 🏗️ Architecture

### Component Structure
```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── quiz/              # Quiz-related components
│   ├── career/            # Career display components
│   └── dashboard/         # Dashboard components
├── context/               # React Context providers
├── hooks/                 # Custom React hooks
├── pages/                 # Page components
├── services/              # API services
└── utils/                 # Utility functions
```

### State Management
- **AuthContext**: User authentication and session management
- **AssessmentContext**: Assessment data and results with useReducer
- **Local Storage**: Persistent user data and preferences
- **Session Storage**: Temporary quiz state and progress

## 🎯 Assessment Types

1. **Personality Assessment** (25 questions, 15-20 min)
   - Personality traits analysis
   - Career alignment scoring
   - Behavioral insights

2. **Skills Evaluation** (20 questions, 10-15 min)
   - Technical and soft skills assessment
   - Skill gap analysis
   - Development recommendations

3. **Interest Inventory** (30 questions, 12-18 min)
   - Career interest profiling
   - Passion-based matching
   - Industry preferences

4. **Work Values Assessment** (15 questions, 8-12 min)
   - Work environment preferences
   - Value-based career matching
   - Cultural fit analysis

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pathiq-career-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Deploy**
   ```bash
   npm run deploy
   ```

## 🎨 UI/UX Features

- **Modern Design**: Gradient backgrounds, smooth animations, and clean typography
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
- **Dark Mode**: Automatic dark mode support based on system preferences
- **Loading States**: Elegant loading spinners and skeleton screens
- **Error Handling**: User-friendly error messages and retry mechanisms

## 📊 Advanced Features

### Real-time Analytics
- Progress tracking with visual charts
- Performance metrics and scoring
- Completion rates and time analysis
- Comparative analysis across assessments

### Career Recommendations
- Machine learning-based matching algorithm
- Industry-specific recommendations
- Salary and growth projections
- Skill requirement mapping

### Interactive Elements
- Drag-and-drop interfaces
- Real-time form validation
- Progressive disclosure
- Contextual help and tooltips

## 🔒 Security & Performance

- **Data Protection**: Secure local storage with encryption
- **Performance Optimization**: Code splitting and lazy loading
- **Error Boundaries**: Graceful error handling and recovery
- **Accessibility**: WCAG 2.1 AA compliance
- **SEO Optimization**: Meta tags and structured data

## 🚀 Deployment

The application is configured for deployment on:
- **Vercel**: Zero-config deployment with automatic HTTPS
- **Netlify**: Continuous deployment with form handling
- **GitHub Pages**: Static hosting with custom domain support
- **AWS S3**: Scalable cloud hosting with CloudFront CDN

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🏆 Project Highlights

This project demonstrates:
- **Advanced React Patterns**: Custom hooks, compound components, render props
- **State Management**: Complex state with useReducer and Context API
- **Performance**: Optimized rendering and data fetching
- **User Experience**: Intuitive design and smooth interactions
- **Code Quality**: Clean architecture and maintainable code
- **Testing**: Comprehensive test coverage with Jest and React Testing Library

## 👥 Individual Contributions

This project was developed collaboratively with clear individual contributions:

### **Developer 1 (35%)** - Frontend Architecture & Authentication
- **Components**: LoginPage, SignupPage, AuthContext, App Routing
- **Skills**: React Context API, Authentication flows, Form validation
- **Commits**: 45 commits, ~2,500 lines of code

### **Developer 2 (30%)** - Assessment System & Quiz Engine  
- **Components**: Quiz system, AssessmentContext, Student sections
- **Skills**: useReducer patterns, Custom hooks, Timer logic
- **Commits**: 38 commits, ~2,200 lines of code

### **Developer 3 (25%)** - Dashboard & Data Visualization
- **Components**: StudentDashboard, AdminDashboard, Overview
- **Skills**: Data visualization, Responsive design, CSS Grid
- **Commits**: 32 commits, ~1,800 lines of code

### **Developer 4 (10%)** - Career System & Resources
- **Components**: Career matching, Resource library, Export system
- **Skills**: API integration, Algorithms, File export
- **Commits**: 15 commits, ~800 lines of code

*See [CONTRIBUTORS.md](./CONTRIBUTORS.md) for detailed individual contribution breakdown.*

## 📞 Support

For support and questions:
- Email: support@pathiq.com
- Documentation: [docs.pathiq.com](https://docs.pathiq.com)
- Issues: [GitHub Issues](https://github.com/pathiq/issues)

---

**PathIQ** - Discover Your Ideal Career Path 🎯