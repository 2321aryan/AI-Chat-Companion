# AI-Chat-Companion
# PAX AI

PAX AI is a mental wellness and self-care companion platform designed to provide supportive, motivational, and gentle interactions. It combines a Node.js/Express backend with a Python-based AI service to offer personalized chat experiences, mood tracking, and task management.

## Features

-   **AI Companion Chat**:
    -   Sentiment analysis to understand user emotions (sad, anxious, positive, neutral).
    -   Personalized response styles: Supportive, Motivational, and Gentle.
    -   Context-aware suggestions (breathing exercises, journaling, self-care).
-   **Mental Wellness Tools**:
    -   Daily Affirmations.
    -   Mood Tracking.
    -   Task Management.
-   **User System**:
    -   Secure Authentication (SignUp/Login).
    -   User Profiles.
-   **Portable Database**:
    -   Uses `mongodb-memory-server` for an easy-to-setup, portable MongoDB instance that requires no external installation.

## Tech Stack

-   **Frontend**: HTML, CSS, JavaScript (Vanilla)
-   **Backend**: Node.js, Express.js
-   **AI Service**: Python, Flask
-   **Database**: MongoDB (In-Memory)

## Prerequisites

Before running the project, ensure you have the following installed:

1.  **Node.js** (v14 or higher)
2.  **Python** (v3.8 or higher)

## Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory:
    ```bash
    cd "genAI project"
    ```

2.  **Install Node.js Dependencies**:
    ```bash
    npm install
    ```

3.  **Install Python Dependencies**:
    Navigate to the `ai-service` directory and install the required Python packages:
    ```bash
    cd ai-service
    pip install -r requirements.txt
    cd ..
    ```

## Running the Application

You need to run both the Node.js backend and the Python AI service for the full application to work.

### 1. Start the Python AI Service
Open a terminal and run:
```bash
npm run ai-service
# OR manually: python ai-service/app.py
```
This will start the Flask server on `http://localhost:5000`.

### 2. Start the Node.js Server
Open a **new** terminal window/tab and run:
```bash
npm start
# OR for development with auto-restart: npm run dev
```
This will start the main application server on `http://localhost:3000` (or the port defined in your environment).

### 3. Access the Application
Open your browser and navigate to:
```
http://localhost:3000
```

## Project Structure

```
genAI project/
├── ai-service/          # Python Flask AI Service
│   ├── app.py           # AI logic and endpoints
│   └── requirements.txt # Python dependencies
├── public/              # Frontend Assets
│   ├── css/             # Stylesheets
│   ├── js/              # Client-side JavaScript
│   ├── index.html       # Main entry point
│   └── ...
├── routes/              # Express API Routes
│   ├── auth.js          # Authentication routes
│   ├── chat.js          # Chat interface routes
│   ├── moods.js         # Mood tracking routes
│   └── ...
├── models/              # Mongoose Models
├── server.js            # Main Node.js Server entry point
├── package.json         # Node.js dependencies and scripts
└── README.md            # Project Documentation
```

## Configuration

-   **Port Configuration**:
    -   Node.js Server: Defaults to Port `3000` (can be configured via `.env`).
    -   Python AI Service: Defaults to Port `5000`.
-   **Database**:
    -   The project uses an in-memory MongoDB instance by default. Data will be reset when the server restarts. To use a persistent database, update the MongoDB connection string in `server.js` or `.env`.
