# CRM Serverless Application

A modern, serverless CRM (Customer Relationship Management) application built with React and deployed on AWS Lambda.

## Features

- **Contacts Management**: Create, edit, and manage your customer contacts
- **Deals Tracking**: Monitor sales opportunities with stages, values, and probabilities
- **Task Management**: Keep track of follow-ups and to-dos with priority levels
- **Dashboard**: Get a quick overview of your CRM metrics
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **Serverless Framework** - AWS Lambda deployment
- **AWS Lambda** - Serverless compute

## Project Structure

```
crm-serverlesss/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (Dashboard, Contacts, Deals, Tasks)
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main app component with routing
│   │   └── App.css        # Global styles
│   ├── package.json
│   └── vite.config.js
├── backend/                # Express API backend
│   ├── src/
│   │   ├── routes/        # API route handlers
│   │   ├── models/        # Data models and storage
│   │   ├── app.js         # Express app configuration
│   │   └── handler.js     # Lambda handler
│   ├── serverless.yml     # Serverless Framework config
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn
- AWS CLI (for deployment)
- AWS account with appropriate permissions

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crm-serverlesss
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../client
   npm install
   ```

### Development

#### Running the Backend

```bash
cd backend
npm start
```

The backend API will start on `http://localhost:3001`

#### Running the Frontend

In a separate terminal:

```bash
cd client
npm run dev
```

The frontend will start on `http://localhost:5173`

### API Endpoints

#### Contacts
- `GET /api/contacts` - Get all contacts
- `GET /api/contacts/:id` - Get a specific contact
- `POST /api/contacts` - Create a new contact
- `PUT /api/contacts/:id` - Update a contact
- `DELETE /api/contacts/:id` - Delete a contact

#### Deals
- `GET /api/deals` - Get all deals
- `GET /api/deals/:id` - Get a specific deal
- `POST /api/deals` - Create a new deal
- `PUT /api/deals/:id` - Update a deal
- `DELETE /api/deals/:id` - Delete a deal

#### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

### Deployment to AWS Lambda

1. **Configure AWS credentials**
   ```bash
   aws configure
   ```

2. **Deploy the backend**
   ```bash
   cd backend
   npm run deploy
   ```

3. **Build the frontend**
   ```bash
   cd ../client
   npm run build
   ```

4. **Update the API URL**

   After deploying the backend, update the `VITE_API_URL` in the frontend to point to your AWS Lambda endpoint.

   Create a `.env` file in the `client` directory:
   ```
   VITE_API_URL=https://your-api-gateway-url.amazonaws.com/dev/api
   ```

5. **Deploy the frontend**

   You can host the frontend on:
   - AWS S3 + CloudFront
   - Vercel
   - Netlify
   - Any static hosting service

### Environment Variables

#### Backend
Set these in `serverless.yml` or as environment variables:
- `STAGE` - Deployment stage (dev, prod)

#### Frontend
Create a `.env` file in the `client` directory:
- `VITE_API_URL` - Backend API URL

### Data Storage

Currently, the application uses an in-memory data store for development purposes. In production, you should integrate with:
- **AWS DynamoDB** - For persistent storage
- **Amazon RDS** - For relational data
- **MongoDB Atlas** - For document storage

### Production Considerations

1. **Database Integration**: Replace the in-memory store with a persistent database
2. **Authentication**: Add user authentication (AWS Cognito, Auth0, etc.)
3. **API Gateway**: Configure rate limiting and API keys
4. **CORS**: Update CORS settings for production domains
5. **Monitoring**: Set up CloudWatch for logging and monitoring
6. **Backup**: Implement data backup strategies
7. **Security**: Add input validation and sanitization

### Features to Add

- User authentication and authorization
- Email notifications
- File attachments for contacts and deals
- Activity timeline
- Reports and analytics
- Search and filtering
- Export to CSV/PDF
- Integration with email providers
- Calendar integration
- Mobile app

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
