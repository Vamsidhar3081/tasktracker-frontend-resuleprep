# Task Tracker Frontend

## Overview
This is the frontend application for the Task Tracker system.  
It is built using React and connects to the backend API using Axios.

The application allows users to register, login, and manage their tasks through a responsive dashboard interface.

---

## Approach

The application was built using a component-based architecture in React.

Authentication is implemented using JWT tokens returned from the backend login API.  
The token is stored in localStorage and automatically attached to protected API requests using an Axios interceptor.

Protected routes ensure that only authenticated users can access the dashboard and task management pages.

Tasks are fetched from the backend and displayed in a responsive table with sticky headers and scroll support.  
Users can create, edit, update status, and delete tasks using modal-based forms.

React hooks (`useState`, `useEffect`) are used for state management and API data loading.

---

## Setup

Install dependencies:

npm install

---

## Run Application

Start the development server:

npm run dev

Application will run at:

http://localhost:5173

---

## Run Tests

npm test

---

## Environment Variables

Create a `.env` file in the project root:

VITE_API_URL=http://localhost:3000

Example file is included as `.env.example`.

---

## Backend API

This frontend connects to the Task Tracker backend running on:

http://localhost:3000