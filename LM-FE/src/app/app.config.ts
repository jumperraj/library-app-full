



// src/app/app.config.ts

export const appConfig = {
  maxBooksPerUser: 3, // Max books a user can borrow at a time
  appName: 'Library Management System',
  roles: {
    admin: 'admin',
    user: 'user'
  },
  apiBaseUrl: 'http://localhost:3000/api', // replace with actual backend URL if any
};

