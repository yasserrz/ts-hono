# API Documentation

## Base URL
```
http://localhost:3000
```

## Endpoints

### Health Check
Check kesehatan aplikasi

**Request:**
```http
GET /health
```

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2025-12-08T10:30:00.000Z",
    "uptime": 123.456
  },
  "timestamp": 1702028400000
}
```

---

### Get All Users
Retrieve semua user

**Request:**
```http
GET /users
```

**Response:**
```json
{
  "success": true,
  "data": [],
  "timestamp": 1702028400000
}
```

---

### Get User by ID
Retrieve user berdasarkan ID

**Request:**
```http
GET /users/:id
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "createdAt": "2025-12-08T10:30:00.000Z"
  },
  "timestamp": 1702028400000
}
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": "User not found",
  "statusCode": 404,
  "timestamp": 1702028400000
}
```

---

### Create User
Membuat user baru

**Request:**
```http
POST /users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30,
    "createdAt": "2025-12-08T10:30:00.000Z"
  },
  "timestamp": 1702028400000
}
```

**Response (Validation Error):**
```json
{
  "success": false,
  "error": "Validation error",
  "statusCode": 422,
  "timestamp": 1702028400000
}
```

## Error Handling

Semua error response mengikuti format:

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400,
  "timestamp": 1702028400000
}
```

### Status Codes
- `200` - OK
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `422` - Unprocessable Entity
- `500` - Internal Server Error
