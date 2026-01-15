# Local Development Setup Guide

This guide will walk you through setting up the portfolio website for local development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20.x or higher ([Download](https://nodejs.org/))
- **npm** 10.x or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- **Google Cloud Account** (for Google Sheets API)
- **Code Editor** (VS Code recommended)

## Step 1: Clone the Repository

```bash
git clone <repository-url>
cd premium-portfolio-website
```

## Step 2: Google Sheets Setup

### 2.1 Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Create Project"
3. Enter project name (e.g., "Portfolio Contact Form")
4. Click "Create"

### 2.2 Enable Google Sheets API

1. In your project, go to "APIs & Services" > "Library"
2. Search for "Google Sheets API"
3. Click "Enable"

### 2.3 Create Service Account

1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "Service Account"
3. Enter service account name (e.g., "portfolio-sheets-api")
4. Click "Create and Continue"
5. Skip optional steps and click "Done"

### 2.4 Generate Service Account Key

1. Click on the created service account
2. Go to "Keys" tab
3. Click "Add Key" > "Create new key"
4. Select "JSON" format
5. Click "Create" - a JSON file will download

### 2.5 Create Google Sheet

1. Go to [Google Sheets](https://sheets.google.com/)
2. Create a new spreadsheet
3. Name it "Portfolio Contact Submissions"
4. In the first row, add headers:
   - `Timestamp` | `Name` | `Email` | `Phone` | `Message` | `Status`
5. Copy the Sheet ID from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/{SHEET_ID}/edit`
6. Click "Share" and add the service account email (from the JSON file) with "Editor" access

## Step 3: Backend Setup

### 3.1 Install Dependencies

```bash
cd backend
npm install
```

### 3.2 Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` file with your credentials:

```env
PORT=5000
NODE_ENV=development

# From the service account JSON file
GOOGLE_SHEETS_ID=your_sheet_id_from_url
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com

# Copy the entire private_key value from JSON (including quotes and \n)
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour private key here\n-----END PRIVATE KEY-----\n"

FRONTEND_URL=http://localhost:5173
```

> **Important**: The `GOOGLE_PRIVATE_KEY` must include quotes and literal `\n` characters for newlines.

### 3.3 Test Backend

```bash
npm run dev
```

You should see:
```
[INFO] Server running on port 5000 { environment: 'development', port: 5000 }
[INFO] Google Sheets connection verified
```

Test the health check:
```bash
curl http://localhost:5000/api/contact/health
```

Expected response:
```json
{
  "success": true,
  "message": "API is running",
  "data": {
    "timestamp": "2025-01-15T10:30:00.000Z",
    "sheetsConnected": true
  }
}
```

## Step 4: Frontend Setup

### 4.1 Open New Terminal

Keep the backend running and open a new terminal window.

### 4.2 Install Dependencies

```bash
cd frontend
npm install
```

### 4.3 Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:5000
```

### 4.4 Start Frontend

```bash
npm run dev
```

The application should open at `http://localhost:5173`

## Step 5: Verify Everything Works

### 5.1 Test the Contact Form

1. Navigate to `http://localhost:5173`
2. Scroll to the contact section
3. Fill out the form with test data:
   - Name: "Test User"
   - Email: "test@example.com"
   - Phone: "+1 555 123 4567"
   - Message: "This is a test message to verify the form works correctly."
4. Click "Send Message"
5. You should see a success toast notification
6. Check your Google Sheet - a new row should appear with the submission

### 5.2 Verify Animations

- Hero section should have animated gradient background
- Text should reveal with GSAP animations
- Service cards should hover and lift
- Portfolio items should filter correctly
- All buttons should have magnetic effect on hover

## Step 6: Development Workflow

### Backend Development

```bash
cd backend
npm run dev      # Start with nodemon (auto-restart)
npm test        # Run tests
npm start       # Production mode
```

### Frontend Development

```bash
cd frontend
npm run dev           # Start dev server
npm run build         # Build for production
npm run preview       # Preview production build
npm test             # Run tests
npm run test:coverage # Run tests with coverage
```

## Troubleshooting

### Google Sheets Connection Failed

**Problem**: `sheetsConnected: false` in health check

**Solutions**:
1. Verify service account email has edit access to the sheet
2. Check that `GOOGLE_PRIVATE_KEY` includes `\n` characters (not actual newlines)
3. Ensure Sheet ID is correct
4. Verify Google Sheets API is enabled in Cloud Console

**Test the key format**:
```javascript
// The private key should look like this in .env:
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----\n"

// NOT like this:
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
MIIE...
-----END PRIVATE KEY-----"
```

### CORS Errors

**Problem**: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solutions**:
1. Verify `FRONTEND_URL` in backend `.env` matches your frontend URL exactly
2. Restart backend after changing `.env`
3. Check browser console for the exact origin being blocked

### Port Already in Use

**Problem**: "Port 5000 is already in use"

**Solutions**:
1. Kill the process: `npx kill-port 5000`
2. Or change port in backend `.env`: `PORT=5001`
3. Update frontend `.env` to match: `VITE_API_URL=http://localhost:5001`

### Form Validation Not Working

**Problem**: Form submits without validation

**Solutions**:
1. Check browser console for errors
2. Verify React Hook Form and Zod are installed: `npm list react-hook-form zod`
3. Clear browser cache
4. Restart frontend dev server

### Animations Not Running

**Problem**: Animations don't play

**Solutions**:
1. Check if GSAP and Framer Motion are installed
2. Open browser DevTools > Performance > check for errors
3. Try in a different browser
4. Verify GPU acceleration is enabled

## Next Steps

- Read [API.md](API.md) for complete API documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Review [ARCHITECTURE.md](ARCHITECTURE.md) for system architecture

## Getting Help

If you're stuck:

1. Check the error message in the terminal
2. Review this setup guide carefully
3. Check browser console for frontend errors
4. Verify all environment variables are set correctly
5. Contact: hello@webcraft.studio

---

Happy coding! 🚀
