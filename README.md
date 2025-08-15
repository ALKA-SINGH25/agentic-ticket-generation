# Agentic Ticket Generation Dashboard

A modern React frontend application built with TailwindCSS for managing and monitoring support tickets with workflow and status tracking.

## Features

- **Dashboard Overview**: View all tickets with statistics and filtering
- **Ticket Management**: Update ticket workflow and status
- **Modern UI**: Clean, responsive design using TailwindCSS
- **Real-time Updates**: Fetch and update ticket information
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 19 with functional components and hooks
- **Styling**: TailwindCSS for modern, utility-first CSS
- **Routing**: React Router for navigation
- **HTTP Client**: Axios for API communication
- **State Management**: React hooks (useState, useEffect)

## Project Structure

```
src/
├── components/
│   ├── Navbar.js          # Navigation component
│   └── TicketTable.js     # Table component for displaying tickets
├── pages/
│   ├── Dashboard.js       # Main dashboard page
│   └── TicketView.js      # Individual ticket view/edit page
├── api.js                 # API service functions
├── mockData.js            # Mock data for development
├── App.js                 # Main app component with routing
└── index.js               # App entry point
```

## Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

### 3. Build for Production
```bash
npm run build
```

## Configuration

### API Configuration
The application is configured to use mock data by default for development. To connect to a real backend:

1. Update the `API_BASE_URL` in `src/api.js`
2. Set `USE_MOCK = false` in `src/api.js`
3. Ensure your backend provides the following endpoints:
   - `GET /api/tickets` - Fetch all tickets
   - `GET /api/tickets/:id` - Fetch ticket by ID
   - `PUT /api/tickets/:id` - Update ticket

### Mock Data
The application includes sample ticket data for testing:
- 6 sample tickets with different workflows and statuses
- Simulated API delays for realistic testing
- Editable ticket properties (workflow and status)

## Usage

### Dashboard
- View all tickets in a responsive table
- See statistics for total, open, and in-progress tickets
- Click "View Details" to navigate to individual tickets
- Use the refresh button to reload ticket data

### Ticket Details
- View complete ticket information
- Update workflow (Loan Workflow or Other Workflow)
- Change status (Open, In Progress, or Closed)
- Navigate back to dashboard after updates

## API Endpoints

### Get All Tickets
```http
GET /api/tickets
```

### Get Ticket by ID
```http
GET /api/tickets/:id
```

### Update Ticket
```http
PUT /api/tickets/:id
Content-Type: application/json

{
  "workflow": "Loan Workflow",
  "status": "In Progress"
}
```

## Ticket Data Structure

```javascript
{
  ticketId: "T001",
  message: "Customer needs assistance with loan application process...",
  workflow: "Loan Workflow", // or "Other Workflow"
  status: "Open" // "Open", "In Progress", or "Closed"
}
```

## Customization

### Styling
- All styling is done with TailwindCSS utility classes
- Custom CSS can be added in `src/App.css` or `src/index.css`
- Color schemes and spacing can be modified in `tailwind.config.js`

### Adding New Features
- New components can be added to the `components/` directory
- Additional pages can be added to the `pages/` directory
- API functions can be extended in `api.js`

## Development

### Available Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App (not recommended)

### Code Style
- Functional components with React hooks
- Consistent naming conventions
- Proper error handling and loading states
- Responsive design principles

## Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in package.json or kill the process using the port
2. **API errors**: Check the console for detailed error messages
3. **Styling issues**: Ensure TailwindCSS is properly configured
4. **Routing problems**: Verify React Router is properly installed

### Debug Mode
- Open browser developer tools to see console logs
- Check Network tab for API requests
- Use React Developer Tools extension for component debugging

## Deployment

### Build Process
1. Run `npm run build`
2. The `build/` folder contains production-ready files
3. Deploy the contents to your web server

### Environment Variables
- Create `.env` files for different environments
- Use `REACT_APP_` prefix for custom variables
- Update API URLs for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or issues:
1. Check the troubleshooting section
2. Review the code comments
3. Open an issue on the repository
4. Contact the development team

---

**Note**: This application is currently using mock data for development. Remember to configure the real API endpoints before deploying to production.
