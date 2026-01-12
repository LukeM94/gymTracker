# 💪 Gym Tracker

A simple gym tracking application to replace your Google Sheets! Built with Angular, NestJS, MongoDB, and Docker. 

## Project Status
This is a personal side project built for my own use.
It’s functional but still evolving and not intended as a polished SaaS.

## Features

- 📊 **Spreadsheet-like Interface**: Track your workouts in a familiar Google Sheets format
- 🏋️ **Multiple Workouts**: Create separate workouts (Leg Day, Arm Day, etc.)
- 📝 **Exercise Notes**: Add notes to remember machine locations or settings
- 📅 **Date-based Tracking**: Log weights for each exercise by date
- 🐳 **Fully Dockerized**: Everything runs in Docker containers

## Quick Start

### Prerequisites

- Docker Desktop installed on your machine
- Docker Compose (comes with Docker Desktop)

### Running the Application

1. **Clone or navigate to the project directory:**
   ```bash
   cd gymTracker
   ```

2. **Start all services with Docker Compose:**
   ```bash
   docker compose up --build
   ```

   This will start:
   - MongoDB on port `27017`
   - NestJS Backend API on port `3000`
   - Angular Frontend on port `4200`

3. **Access the application:**
   - Open your browser and go to: **http://localhost:4200**

4. **Stop the application:**
   ```bash
   docker compose down
   ```

## Usage Guide

### Creating Your First Workout

1. Click **"+ New Workout"** in the sidebar
2. Enter a name like "Leg Day" or "Arm Day"
3. Click **"Create"**

### Adding Exercises

1. Select a workout from the sidebar
2. Click **"+ Add Exercise"**
3. Enter the exercise name (e.g., "Leg Press", "Seated Leg Curl")
4. Optionally add notes (e.g., "Faces entrance", "Beside vending machine")
5. Click **"Add"**

### Logging Workouts

1. Click **"+ Add Date Column"** to add a new date
2. Enter the date in DD/MM/YY format (e.g., 08/01/26)
3. Click the button to add the column
4. Enter the weight for each exercise on that date
5. Changes are automatically saved!

## Project Structure

```
gymTracker/
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── workouts/       # Workout module (controllers, services, schemas)
│   │   ├── app.module.ts   # Main app module
│   │   └── main.ts         # Application entry point
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Angular App
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/ # UI components
│   │   │   ├── models/     # TypeScript interfaces
│   │   │   └── services/   # API services
│   │   ├── index.html
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml      # Docker orchestration
```

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /workouts` - Get all workouts
- `POST /workouts` - Create a new workout
- `GET /workouts/:id` - Get a specific workout
- `PUT /workouts/:id` - Update a workout
- `DELETE /workouts/:id` - Delete a workout
- `POST /workouts/:id/exercises/:exerciseName/entries` - Add weight entry

## Development

### Backend Development

```bash
cd backend
npm install
npm run start:dev
```

### Frontend Development

```bash
cd frontend
npm install
npm start
```

### Database

MongoDB runs in a Docker container with data persisted in a Docker volume named `mongo-data`.

To reset the database:
```bash
docker compose down -v
docker compose up --build
```

## Tech Stack

- **Frontend**: Angular 17 with TypeScript
- **Backend**: NestJS with TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Containerization**: Docker & Docker Compose

## Troubleshooting

**Port conflicts**: If ports 3000, 4200, or 27017 are already in use:
- Stop other services using those ports
- Or modify the ports in `docker-compose.yml`

**Data not persisting**: Make sure Docker volumes are properly created:
```bash
docker volume ls
```

**Backend can't connect to MongoDB**: Wait a few seconds after starting containers for MongoDB to fully initialize.

## License

MIT