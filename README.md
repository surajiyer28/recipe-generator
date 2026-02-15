# RASOI - Recipe Generator

An AI-powered recipe generator that creates recipes from ingredients using a pre-trained RNN model. Users can search by ingredient to get generated recipes, and share their own recipes through a community feed.

## Tech Stack

| Component | Technologies |
|---|---|
| **Frontend** | React, Material UI, Ant Design, React Router v5 |
| **API Server** | Node.js, Express, Mongoose |
| **Recipe API** | Python, Flask, TensorFlow (Keras LSTM) |
| **Database** | MongoDB Atlas |

## Project Structure

```
├── frontend/
│   └── rasoi-app/             # React frontend (port 3000)
│       └── src/
│           ├── Containers/    # Pages - Home, Login, Signup, Feed, Create, About
│           └── Components/    # Navbar, RecipeCard
├── backend/
│   ├── server/
│   │   ├── Node Server/       # Express API server (port 3001)
│   │   │   ├── models/        # Mongoose schemas - Endusers, Posts
│   │   │   └── routes/        # REST routes - endusers, posts
│   │   └── recipe-generator-k/ # Flask recipe generation API (port 5000)
│   │       ├── api.py         # Flask app
│   │       ├── detect.py      # Model inference logic
│   │       ├── recipe_generation_rnn.h5  # Pre-trained RNN model
│   │       └── tokenizer.pickle
│   └── model/
│       └── Model_Training.ipynb  # Model training notebook
└── Supporting references/     # Datasets, papers, reference docs
```

## Features

- **Recipe Generation** - Enter an ingredient and get an AI-generated recipe with title, ingredients, and instructions
- **User Authentication** - Sign up and log in
- **Community Feed** - Browse, create, and share recipes with other users

## Getting Started

### Prerequisites

- Node.js (v18+)
- Python 3.12
- MongoDB Atlas account (or local MongoDB)

### 1. Frontend

```bash
cd frontend/rasoi-app
npm install
npm start
```

Runs on http://localhost:3000

### 2. Node API Server

```bash
cd backend/server/Node\ Server
npm install
```

Create a `.env` file:

```
DB_CONNECTION_STRING=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/rasoi?retryWrites=true&w=majority
```

```bash
node app.js
```

Runs on http://localhost:3001

### 3. Flask Recipe API

```bash
cd backend/server/recipe-generator-k
python -m venv venv
```

Activate the virtual environment:

```bash
# Windows
venv\Scripts\activate

# Linux/macOS
source venv/bin/activate
```

Install dependencies:

```bash
pip install flask flask-cors numpy tensorflow tf-keras keras-preprocessing
```

Start the server:

```bash
python api.py
```

Runs on http://localhost:5000

## API Endpoints

### Node API (port 3001)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/enduser/add` | Register a new user |
| POST | `/enduser/login` | Log in |
| GET | `/enduser/:email` | Get user by email |
| GET | `/post/getall` | Get all posts |
| POST | `/post/add` | Create a new post |

### Recipe API (port 5000)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/:ingredient` | Generate a recipe from an ingredient |
