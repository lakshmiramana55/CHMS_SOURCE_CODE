# API Service Documentation

This folder contains the centralized API service for the Grace Community Church application.

## Structure

```
services/
└── api/
    ├── config.js          # Base URL and endpoint configurations
    ├── httpMethods.js     # HTTP methods (GET, POST, PUT, DELETE)
    ├── apiCalls.js        # All API method implementations
    ├── index.js           # Main exports and API groups
    └── README.md          # This documentation
```

## Usage

### Basic Usage

```javascript
import ApiCalls from '@/services/api';

// Login
const loginData = await ApiCalls.login({ email, password });

// Get user profile
const profile = await ApiCalls.getUserProfile();

// Create a post
const newPost = await ApiCalls.createWallPost(postData);
```

### Using Specific API Groups

```javascript
import { AuthAPI, UserAPI, FamilyAPI } from '@/services/api';

// Authentication
const loginResult = await AuthAPI.login(credentials);

// User management
const profile = await UserAPI.getProfile();

// Family management
const familyMembers = await FamilyAPI.getFamilyMembers();
```

### Using HTTP Methods Directly

```javascript
import { apiService } from '@/services/api';

// Custom API call
const customData = await apiService.get('/custom-endpoint');
const result = await apiService.post('/custom-endpoint', data);
```

### Error Handling

All API methods include error handling:

```javascript
try {
  const result = await ApiCalls.login(credentials);
  // Handle success
} catch (error) {
  console.error('Login failed:', error.message);
  // Handle error
}
```

## Features

- **Centralized Configuration**: Single base URL configuration
- **Authentication**: Automatic token handling
- **Error Handling**: Consistent error management
- **File Upload**: Built-in file upload support
- **Type Safety**: Well-defined API methods
- **Modular**: Organized by feature groups

## Base URL

The API uses: `https://ccsubbu.vmaxtechservices.help/ccsubbuAPI/api`

## Available API Groups

- **AuthAPI**: Authentication and login
- **UserAPI**: User profile management
- **MemberAPI**: Member directory operations
- **FamilyAPI**: Family management
- **WallOfWonderAPI**: Posts and content
- **FollowAPI**: Follow/unfollow members
- **SpiritualPathAPI**: Spiritual journey tracking
- **CalendarAPI**: Events and calendar
- **NotificationAPI**: Notifications management

## Adding New APIs

1. Add endpoint to `config.js`
2. Add method to `apiCalls.js`
3. Export in `index.js` if needed

Example:
```javascript
// In config.js
NEW_ENDPOINT: '/NewFeature/endpoint',

// In apiCalls.js
static async newMethod(data) {
  return await apiService.post(API_ENDPOINTS.NEW_ENDPOINT, data);
}
```
