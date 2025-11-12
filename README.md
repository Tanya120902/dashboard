# Reboo8 Agent Dashboard

A professional, modular frontend dashboard for Reboo8 agents built with React and Tailwind CSS.

## 🎯 Features

### ✅ Implemented (MVP)
- **Responsive Header** with menu toggle, chatbot, notifications, and profile
- **Sidebar Navigation** with smooth transitions
- **Dashboard Widgets**:
  - Hours Worked (non-clickable for MVP)
  - L1 Assessment Score Card
  - Expandable Earnings Card with detailed breakdown
  - Active Projects with CCASS integration
  - Training & Certificates (grid/list view)
- **Professional UI** with Reboo8 brand colors (Blue, Dark Blue, White)
- **Mobile-First Design** with responsive layouts

### 🔄 Ready for Backend Integration
All components have TODO comments marking API integration points.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Navigate to project directory
cd reboo8-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
reboo8-dashboard/
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx                 # Main header component
│   │   │   ├── NotificationDropdown.jsx   # Notification menu
│   │   │   └── ProfileDropdown.jsx        # Profile menu
│   │   ├── Sidebar/
│   │   │   └── Sidebar.jsx                # Navigation sidebar
│   │   └── Dashboard/
│   │       ├── Dashboard.jsx              # Main dashboard container
│   │       ├── HoursDialog.jsx            # Hours worked widget
│   │       ├── AssessmentScoreCard.jsx    # Assessment scores
│   │       ├── EarningsCard.jsx           # Earnings breakdown
│   │       ├── ActiveProjectsCard.jsx     # Project cards
│   │       └── TrainingCertificatesCard.jsx # Certificates
│   ├── App.jsx                             # Root component
│   ├── App.css                             # Global styles
│   └── main.jsx                            # Entry point
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

---

## 🔌 API Integration Guide

### Authentication Setup

```javascript
// src/utils/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.VITE_API_BASE_URL || 'https://api.reboo8.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### API Endpoints Reference

#### 1. Hours Worked
**File**: `src/components/Dashboard/HoursDialog.jsx`

```javascript
// TODO: Replace mock data with API call
import api from '../../utils/api';

const fetchHoursData = async () => {
  try {
    const response = await api.get('/api/agent/hours');
    return response.data;
  } catch (error) {
    console.error('Error fetching hours:', error);
    throw error;
  }
};

// Expected Response Format:
// {
//   totalHours: 42.5,
//   thisWeek: 12.5,
//   thisMonth: 42.5,
//   target: 160,
//   percentage: 26.5
// }
```

#### 2. Assessment Score
**File**: `src/components/Dashboard/AssessmentScoreCard.jsx`

```javascript
// API Endpoint: GET /api/agent/assessment-score
// Expected Response:
// {
//   level: 'L1',
//   score: 87,
//   maxScore: 100,
//   grade: 'A',
//   category: 'Customer Support',
//   completedDate: '2025-10-15',
//   nextAssessment: 'L2',
//   status: 'Passed'
// }
```

#### 3. Earnings Data
**File**: `src/components/Dashboard/EarningsCard.jsx`

```javascript
// API Endpoint: GET /api/agent/earnings
// Expected Response:
// {
//   totalEarnings: 45750,
//   currency: '₹',
//   currentMonth: 'November 2025',
//   breakdown: {
//     taskBasis: 12500,
//     hourBasis: 18750,
//     projectBasis: 14500
//   },
//   pendingPayments: 8250,
//   payoutSchedule: '15th of every month',
//   bonusCommissions: 2500,
//   nextPayout: '2025-11-15'
// }
```

#### 4. Projects Data
**File**: `src/components/Dashboard/ActiveProjectsCard.jsx`

```javascript
// API Endpoint: GET /api/agent/projects
// Expected Response:
// {
//   activeCount: 2,
//   upcomingCount: 1,
//   projects: [
//     {
//       id: 1,
//       title: 'Customer Support - E-commerce',
//       client: 'TechMart Solutions',
//       status: 'active',
//       progress: 65,
//       dueDate: '2025-11-20',
//       type: 'hourly',
//       rate: 450,
//       hoursWorked: 26,
//       totalHours: 40,
//       priority: 'high',
//       ccassLink: 'https://ccass.reboo8.com/project/1'
//     }
//   ]
// }
```

#### 5. Certifications
**File**: `src/components/Dashboard/TrainingCertificatesCard.jsx`

```javascript
// API Endpoint: GET /api/agent/certifications
// Expected Response:
// [
//   {
//     id: 1,
//     title: 'Customer Service Excellence',
//     issuer: 'Reboo8 Academy',
//     issueDate: '2025-09-15',
//     expiryDate: '2026-09-15',
//     credentialId: 'RB8-CSE-2025-001234',
//     status: 'active',
//     skills: ['Communication', 'Problem Solving'],
//     certificateUrl: 'https://...'
//   }
// ]
```

#### 6. Notifications
**File**: `src/components/Header/NotificationDropdown.jsx`

```javascript
// API Endpoint: GET /api/agent/notifications
// Expected Response:
// [
//   {
//     id: 1,
//     type: 'task',
//     title: 'New Task Available',
//     message: 'Customer Support - High Priority',
//     time: '5 minutes ago',
//     icon: 'fa-tasks',
//     color: 'text-blue-500',
//     bgColor: 'bg-blue-50',
//     isUnread: true
//   }
// ]
```

#### 7. User Profile
**File**: `src/components/Header/ProfileDropdown.jsx`

```javascript
// API Endpoint: GET /api/agent/profile
// Expected Response:
// {
//   name: 'Piyush Tiwari',
//   email: 'piyush.tiwari@reboo8.com',
//   role: 'Customer Support Specialist',
//   avatar: 'PT'
// }
```

---

## 🎨 Design System

### Colors
```javascript
// Reboo8 Brand Colors (defined in tailwind.config.js)
reboo8-blue: '#1E88E5'        // Primary blue
reboo8-dark-blue: '#0D47A1'   // Dark blue
reboo8-light-blue: '#42A5F5'  // Light blue accent
```

### Component Classes
- `.card-hover` - Card hover animation
- `.slide-in` - Sidebar slide animation

---

## 🔐 Environment Variables

Create `.env` file in root:

```env
VITE_API_BASE_URL=https://api.reboo8.com
VITE_CCASS_BASE_URL=https://ccass.reboo8.com
```

---

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

---

## ✅ TODO Checklist

### Priority 1 (Backend Integration)
- [ ] Create `src/utils/api.js` with axios setup
- [ ] Implement authentication flow
- [ ] Connect Hours Dialog to API
- [ ] Connect Assessment Score to API
- [ ] Connect Earnings Card to API
- [ ] Connect Projects Card to API
- [ ] Connect Certifications to API
- [ ] Connect Notifications to API
- [ ] Connect Profile to API

### Priority 2 (Additional Views)
- [ ] Implement Saved Jobs page
- [ ] Implement Past Applications page
- [ ] Implement Ratings & Feedback page
- [ ] Implement Settings page
- [ ] Implement FAQ page

### Priority 3 (Features)
- [ ] Add real-time notifications with WebSocket
- [ ] Implement invoice download functionality
- [ ] Add chatbot integration
- [ ] Add search and filter for projects
- [ ] Add pagination for certifications

### Priority 4 (Polish)
- [ ] Add loading states
- [ ] Add error handling
- [ ] Add success/error toasts
- [ ] Add skeleton loaders
- [ ] Add animations and transitions
- [ ] Add unit tests
- [ ] Add E2E tests

---

## 🐛 Known Issues / Notes

1. **Hours Dialog**: Currently non-clickable (MVP). Will be made interactive in future versions.
2. **Chatbot**: Icon is present but not connected to chatbot backend.
3. **Invoice Generation**: Button present but functionality pending backend implementation.

---

## 🤝 Contributing

### Code Style
- Use functional components with hooks
- Keep components under 300 lines
- Add TODO comments for API integration points
- Use meaningful variable names
- Add JSDoc comments for functions

### Component Structure
```javascript
/**
 * Component description
 * TODO: API integration notes
 */
const Component = ({ props }) => {
  // State
  // Effects
  // Handlers
  // Render
};
```

---

## 📞 Support

For questions or issues:
- Open an issue on the repository
- Contact: dev@reboo8.com

---

## 📄 License

Proprietary - Reboo8 © 2025

---

**Built with ❤️ by the Reboo8 Team**
