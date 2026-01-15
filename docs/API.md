# API Documentation

## Base URL

**Development**: `http://localhost:5000`  
**Production**: `https://your-api-domain.onrender.com`

## Endpoints

### 1. Root Endpoint

**GET** `/`

Returns API information.

#### Response (200 OK)
```json
{
  "success": true,
  "message": "Portfolio API Server",
  "version": "1.0.0"
}
```

---

### 2. Submit Contact Form

**POST** `/api/contact`

Submit a contact form. Data is validated and saved to Google Sheets.

#### Rate Limiting
- **Limit**: 5 requests per 15 minutes per IP address
- **Response Code**: 429 Too Many Requests

#### Request Headers
```
Content-Type: application/json
```

#### Request Body
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "message": "I would like to discuss a project with you."
}
```

#### Field Validation Rules

| Field | Type | Required | Min Length | Max Length | Pattern |
|-------|------|----------|------------|------------|---------|
| name | string | Yes | 2 | 50 | Letters and spaces only |
| email | string | Yes | 5 | - | Valid email format |
| phone | string | Yes | 10 | 20 | Numbers, spaces, +, -, (, ) |
| message | string | Yes | 10 | 500 | Any characters |

#### Success Response (200 OK)
```json
{
  "success": true,
  "message": "Contact form submitted successfully",
  "data": {
    "submittedAt": "2025-01-15T10:30:00.000Z"
  }
}
```

#### Error Response - Validation Error (400 Bad Request)
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    },
    {
      "field": "message",
      "message": "Message must be at least 10 characters"
    }
  ]
}
```

#### Error Response - Rate Limit (429 Too Many Requests)
```json
{
  "success": false,
  "message": "Too many requests. Please try again in 15 minutes."
}
```

#### Error Response - Server Error (500 Internal Server Error)
```json
{
  "success": false,
  "message": "An unexpected error occurred"
}
```

---

### 3. Health Check

**GET** `/api/contact/health`

Check API health and Google Sheets connection status.

#### Response (200 OK)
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

#### Response - Unhealthy (500 Internal Server Error)
```json
{
  "success": false,
  "message": "Health check failed"
}
```

---

## Example Usage

### Using cURL

```bash
curl -X POST https://your-api-domain.onrender.com/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1 (555) 123-4567",
    "message": "I would like to discuss a project with you."
  }'
```

### Using JavaScript (Fetch)

```javascript
const response = await fetch('https://your-api-domain.onrender.com/api/contact', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    message: 'I would like to discuss a project with you.',
  }),
});

const data = await response.json();
console.log(data);
```

### Using Axios

```javascript
import axios from 'axios';

try {
  const response = await axios.post('https://your-api-domain.onrender.com/api/contact', {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
    message: 'I would like to discuss a project with you.',
  });
  
  console.log(response.data);
} catch (error) {
  console.error(error.response.data);
}
```

---

## Error Handling

All API responses follow a consistent structure:

**Success Response**:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

**Error Response**:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* optional detailed errors */ ]
}
```

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 400 | Bad Request (validation errors) |
| 404 | Not Found |
| 429 | Too Many Requests (rate limit exceeded) |
| 500 | Internal Server Error |

---

## Security

### Rate Limiting

- **Contact Form**: 5 requests per 15 minutes per IP
- **General API**: 100 requests per 15 minutes per IP

### CORS

The API accepts requests only from the configured frontend URL:
- Development: `http://localhost:5173`
- Production: Your Vercel deployment URL

### Headers

All responses include security headers via Helmet.js:
- `X-DNS-Prefetch-Control`
- `X-Frame-Options`
- `Strict-Transport-Security`
- `X-Content-Type-Options`
- `X-XSS-Protection`

---

## Google Sheets Integration

Contact form submissions are automatically saved to Google Sheets with the following columns:

| Column | Description |
|--------|-------------|
| Timestamp | ISO 8601 timestamp of submission |
| Name | Contact name |
| Email | Contact email |
| Phone | Contact phone number |
| Message | Contact message |
| Status | Default: "New" |

---

## Versioning

Current API version: **v1.0.0**

The API does not currently use URL versioning. Future versions will be accessible via `/api/v2/` prefix.

---

## Support

For API support, please contact:
- Email: hello@webcraft.studio
- Documentation: See [SETUP.md](SETUP.md) for troubleshooting

