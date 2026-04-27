# LegalAI - AI Enabled Legal Assistance Platform

## Frontend Application

This is the frontend for the AI Enabled Legal Assistance Platform, designed for Ethiopian citizens to access legal information, find lawyers, and manage legal cases.

### Features

- **Dashboard** - Overview of cases, appointments, and system status
- **AI Legal Engine** - Ask questions about Ethiopian law with jurisdiction filtering
- **Document Analyzer** - Upload and analyze legal documents
- **Case Management** - Track and manage legal cases
- **Smart Matching** - Find lawyers based on specialization and needs
- **Bilingual Support** - English and Amharic

### Design

- Color scheme based on image: Dark navy sidebar (#1E1E2D) with blue accents (#4A6CF7)
- Clean, professional legal design
- Responsive for mobile and desktop
- Ethiopian flag colors as accents

### Technologies Used

- React.js
- React Router for navigation
- Axios for API calls
- React Icons for icons
- CSS3 for styling

### Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create .env file:
   ```text
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_AI_SERVICE_URL=http://localhost:5001
   ```

3. Start development server:
   ```bash
   npm start
   ```

4. Build for production:
   ```bash
   npm run build
   ```

### Folder Structure
```text
src/
├── assets/          # CSS, images, fonts
├── components/      # Reusable components
├── pages/          # Page components
├── services/       # API services
├── context/        # React context
├── hooks/          # Custom hooks
├── utils/          # Utilities
├── App.js          # Main app component
└── index.js        # Entry point
```

### Key Pages
`/dashboard` - Main dashboard (as shown in image)
`/ai-engine` - AI Legal Engine with jurisdiction filtering
`/document-analyzer` - Document analysis
`/case-management` - Case tracking
`/smart-matching` - Lawyer matching

### Color Reference
Sidebar Background: #1E1E2D
Primary Blue: #4A6CF7
Success Green: #10B981 (for status)
Background: #F5F7FA
Cards: #FFFFFF

### Browser Support
Chrome (latest)
Firefox (latest)
Safari (latest)
Edge (latest)

### License
This project is developed for academic purposes.
