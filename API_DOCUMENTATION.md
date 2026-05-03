# Portfolio API Documentation

This document describes the API endpoints required for the dynamic portfolio website.

## Base URL

- **Development**: `http://localhost:3001`
- **Production**: Configure via `API_BASE_URL` environment variable

## Environment Configuration

1. Copy `.env.example` to `.env.local` for local development
2. Set your API base URL:
   ```
   API_BASE_URL=http://localhost:3001
   ```
3. For production, create `.env` or `.env.production` with your production API URL

## API Endpoints

### 1. Skills API

**Endpoint**: `GET /api/skills`

**Response**:
```json
[
  {
    "name": "React",
    "level": 90,
    "category": "frontend",
    "icon": "💻"
  },
  {
    "name": "TypeScript",
    "level": 85,
    "category": "frontend",
    "icon": "💻"
  },
  {
    "name": "Node.js",
    "level": 80,
    "category": "backend",
    "icon": "⚙️"
  }
]
```

**Fields**:
- `name` (string, required): Name of the skill
- `level` (number, required): Proficiency level (0-100)
- `category` (string, required): One of `frontend`, `backend`, `tools`, `other`
- `icon` (string, optional): Emoji or icon representing the skill

---

### 2. Experience API

**Endpoint**: `GET /api/experience`

**Response**:
```json
[
  {
    "id": "exp-1",
    "company": "Tech Company",
    "position": "Senior Frontend Developer",
    "startDate": "2021-01",
    "endDate": "Present",
    "description": [
      "Led development of React-based web applications",
      "Implemented CI/CD pipelines",
      "Mentored junior developers"
    ],
    "technologies": ["React", "TypeScript", "Node.js", "AWS"]
  }
]
```

**Fields**:
- `id` (string, required): Unique identifier
- `company` (string, required): Company name
- `position` (string, required): Job title
- `startDate` (string, required): Start date (YYYY-MM format)
- `endDate` (string, required): End date (YYYY-MM format or "Present")
- `description` (array of strings, required): List of responsibilities/achievements
- `technologies` (array of strings, required): Technologies used

---

### 3. Projects API

**Endpoint**: `GET /api/projects`

**Response**:
```json
[
  {
    "id": "proj-1",
    "title": "E-commerce Platform",
    "description": "A modern e-commerce platform built with React and Node.js",
    "image": "/images/project1.jpg",
    "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
    "githubUrl": "https://github.com/username/project",
    "liveUrl": "https://project.com",
    "category": "web"
  }
]
```

**Fields**:
- `id` (string, required): Unique identifier
- `title` (string, required): Project title
- `description` (string, required): Project description
- `image` (string, required): Image URL (absolute or relative)
- `technologies` (array of strings, required): Technologies used
- `githubUrl` (string, optional): GitHub repository URL
- `liveUrl` (string, optional): Live demo URL
- `category` (string, required): One of `web`, `mobile`, `design`, `other`

---

### 4. Stats API

**Endpoint**: `GET /api/stats`

**Response**:
```json
[
  {
    "number": 50,
    "suffix": "+",
    "label": "Projects Completed"
  },
  {
    "number": 5,
    "suffix": "+",
    "label": "Years Experience"
  },
  {
    "number": 30,
    "suffix": "+",
    "label": "Happy Clients"
  },
  {
    "number": 15,
    "suffix": "+",
    "label": "Awards Won"
  }
]
```

**Fields**:
- `number` (number, required): The stat number
- `suffix` (string, optional): Suffix to display (e.g., "+", "K", "%")
- `label` (string, required): Description of the stat

---

### 5. Personal Info API

**Endpoint**: `GET /api/personal`

**Response**:
```json
{
  "name": "Born Pheakkorny",
  "title": "Frontend Developer & Designer",
  "bio": "I craft exceptional digital experiences...",
  "email": "your.email@example.com",
  "phone": "+1234567890",
  "location": "City, Country",
  "avatar": "/images/avatar.jpg",
  "resume": "/files/resume.pdf"
}
```

**Fields**:
- `name` (string, required): Full name
- `title` (string, required): Professional title
- `bio` (string, required): Short bio/description
- `email` (string, required): Contact email
- `phone` (string, optional): Phone number
- `location` (string, optional): Location
- `avatar` (string, optional): Avatar image URL
- `resume` (string, optional): Resume file URL

---

### 6. Social Links API

**Endpoint**: `GET /api/social`

**Response**:
```json
{
  "github": "https://github.com/username",
  "linkedin": "https://linkedin.com/in/username",
  "twitter": "https://twitter.com/username",
  "email": "your.email@example.com"
}
```

**Fields**: Any social media platform with its URL

---

### 7. Contact Form Submission

**Endpoint**: `POST /api/contact/submit`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Project Inquiry",
  "message": "I would like to discuss a project..."
}
```

**Response** (Success):
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

**Response** (Error):
```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Error Handling

All API endpoints should return appropriate HTTP status codes:

- `200` - Success
- `400` - Bad Request (invalid data)
- `404` - Not Found
- `500` - Internal Server Error

Error response format:
```json
{
  "error": {
    "message": "Error description",
    "code": "ERROR_CODE"
  }
}
```

---

## CORS Configuration

Your API should enable CORS to allow requests from your frontend domain:

```javascript
// Example for Express.js
app.use(cors({
  origin: [
    'http://localhost:3005',  // Development
    'https://yourportfolio.com'  // Production
  ]
}));
```

---

## Implementation Notes

### Fallback Mechanism

The frontend application includes fallback data for all endpoints. If an API request fails:

1. The error is logged to the console
2. Static fallback data is used automatically
3. The user experience continues without interruption

This ensures the site works even if:
- The API is temporarily down
- Network connection is lost
- API endpoints are not yet implemented

### Loading States

All API-driven components display loading states while fetching data:
- Skeleton loaders for content
- Smooth transitions between loading and loaded states
- Error boundaries for graceful error handling

### Caching

Consider implementing caching on your API:
- Cache-Control headers
- ETags for conditional requests
- Client-side caching with SWR or React Query (can be added later)

---

## Example Backend Implementation

### Node.js + Express Example

```javascript
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Skills endpoint
app.get('/api/skills', (req, res) => {
  res.json([
    { name: 'React', level: 90, category: 'frontend', icon: '💻' },
    { name: 'TypeScript', level: 85, category: 'frontend', icon: '💻' },
    // ... more skills
  ]);
});

// Experience endpoint
app.get('/api/experience', (req, res) => {
  res.json([
    {
      id: 'exp-1',
      company: 'Tech Company',
      position: 'Senior Developer',
      startDate: '2021-01',
      endDate: 'Present',
      description: ['Led development...'],
      technologies: ['React', 'Node.js']
    }
  ]);
});

// Projects endpoint
app.get('/api/projects', (req, res) => {
  res.json([
    {
      id: 'proj-1',
      title: 'Project Name',
      description: 'Description',
      image: '/images/project1.jpg',
      technologies: ['React', 'Node.js'],
      category: 'web'
    }
  ]);
});

// Stats endpoint
app.get('/api/stats', (req, res) => {
  res.json([
    { number: 50, suffix: '+', label: 'Projects Completed' },
    { number: 5, suffix: '+', label: 'Years Experience' }
  ]);
});

// Contact form submission
app.post('/api/contact/submit', (req, res) => {
  const { name, email, subject, message } = req.body;

  // TODO: Send email or save to database

  res.json({
    success: true,
    message: 'Message sent successfully'
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
```

---

## Testing the API

You can test the current implementation without a backend:

1. The app will attempt to fetch from the API
2. When requests fail (as expected without a backend), fallback data is used
3. Check the browser console to see API request attempts

To implement the backend:

1. Create a separate Node.js project for your API
2. Implement the endpoints described in this document
3. Update `.env.local` with your API URL
4. Restart the development server

---

## Next Steps

1. **Choose a backend**: Node.js/Express, Python/Flask, Ruby/Rails, or serverless (AWS Lambda, Vercel Functions)
2. **Database**: Choose a database for storing your data (MongoDB, PostgreSQL, etc.)
3. **Deploy API**: Deploy your API to a hosting service (Heroku, AWS, DigitalOcean, etc.)
4. **Update environment variables**: Point your frontend to the deployed API
5. **CMS Integration** (Optional): Consider integrating with a headless CMS like:
   - Contentful
   - Strapi
   - Sanity
   - Ghost

---

## Questions?

If you need help implementing the backend API, please let me know what backend technology you prefer, and I can provide more specific implementation guidance.
