---
name: AI User Query App
overview: Build a full-stack app with a React frontend (built by AI) and Node.js/Express backend (built by user with guided steps), using Google Gemini to convert natural language prompts into MongoDB queries over a rich user dataset.
todos:
  - id: be-step1-init
    content: "[BE - You] Step 1: Initialize backend project (npm init, install deps, create folder structure)"
    status: pending
  - id: be-step2-env
    content: "[BE - You] Step 2: Create .env and config files (DB connection, Gemini client)"
    status: pending
  - id: be-step3-model
    content: "[BE - You] Step 3: Create the Mongoose User schema with all 30+ fields"
    status: pending
  - id: be-step4-seed
    content: "[BE - You] Step 4: Write seed script to populate 50 sample users"
    status: pending
  - id: be-step4b-compass
    content: "[BE - You] Step 4b: Connect MongoDB Compass to visualize seeded data"
    status: pending
  - id: be-step5-server
    content: "[BE - You] Step 5: Create Express server entry point with middleware"
    status: pending
  - id: be-step6-routes
    content: "[BE - You] Step 6: Create routes and controllers (GET /users, POST /query)"
    status: pending
  - id: be-step7-gemini
    content: "[BE - You] Step 7: Build Gemini service to convert prompts to MongoDB queries"
    status: pending
  - id: be-step8-error
    content: "[BE - You] Step 8: Add error handling middleware and validation"
    status: pending
  - id: fe-setup
    content: "[FE - AI] Scaffold React + Vite app with full project structure"
    status: completed
  - id: fe-components
    content: "[FE - AI] Build all UI components, API service, styling, and responsive layout"
    status: completed
isProject: false
---

# AI User Query App

## Roles

- **Frontend (FE):** Built entirely by AI
- **Backend (BE):** Built by you, step-by-step, with guided explanations at each step

## Architecture

```mermaid
flowchart LR
    subgraph fe [Frontend - React + Vite]
        PromptInput[Prompt Input]
        ResultCards[Result Cards]
    end

    subgraph be [Backend - Node.js + Express]
        API[Express API]
        Controller[Controllers]
        GeminiService[Gemini Service]
        UserModel[Mongoose Model]
    end

    subgraph ext [External Services]
        Gemini[Google Gemini API]
        MongoDB[(MongoDB)]
    end

    PromptInput -->|"POST /api/query"| API
    API --> Controller
    Controller --> GeminiService
    GeminiService -->|"prompt + schema"| Gemini
    Gemini -->|"MongoDB query JSON"| GeminiService
    GeminiService --> Controller
    Controller --> UserModel
    UserModel --> MongoDB
    MongoDB -->|"results"| UserModel
    UserModel -->|"user records"| Controller
    Controller -->|"JSON response"| API
    API -->|"JSON"| ResultCards
```



## Why Node.js + Express for Backend

Since you're a FE developer, this keeps you in JavaScript on both sides. Think of it this way:

- **express** -- like a traffic controller; it receives HTTP requests and decides which function handles them (similar to React Router, but for API endpoints)
- **mongoose** -- defines the shape of your data in MongoDB (like PropTypes/TypeScript interfaces, but enforced at the database level)
- **@google/generative-ai** -- Google's official SDK to talk to Gemini
- **cors** -- a middleware that tells the browser "yes, the React app on port 5173 is allowed to call this API on port 5000"
- **dotenv** -- reads a `.env` file and puts values into `process.env` (so you never hardcode secrets)
- **express-validator** -- validates incoming request data (professional standard)
- **helmet** -- adds security headers to every response
- **morgan** -- logs every request to the console (helpful for debugging)

## Project Structure (Professional Standard)

```
ai-user-query/
  backend/
    src/
      config/
        db.js               # MongoDB connection setup
        gemini.js            # Gemini client initialization
      constants/
        index.js             # App-wide constants (enums, defaults)
      middlewares/
        errorHandler.js      # Centralized error handling
        validateRequest.js   # Request validation middleware
      models/
        User.js              # Mongoose schema + model
      controllers/
        userController.js    # Business logic for user routes
      routes/
        userRoutes.js        # Route definitions
      services/
        geminiService.js     # Prompt engineering + Gemini API calls
      utils/
        logger.js            # Console logger utility
      seed.js                # Database seeder script
    .env.example             # Template (committed to git)
    .env                     # Actual secrets (git-ignored)
    .gitignore
    package.json
    server.js                # Entry point
  frontend/
    src/
      components/
        SearchBar/
          SearchBar.jsx
          SearchBar.css
        UserCard/
          UserCard.jsx
          UserCard.css
        UserList/
          UserList.jsx
          UserList.css
        Loader/
          Loader.jsx
          Loader.css
        EmptyState/
          EmptyState.jsx
          EmptyState.css
      hooks/
        useQuery.js          # Custom hook for API calls
      services/
        api.js               # Axios instance + API functions
      App.jsx
      App.css
      main.jsx
      index.css
    .env
    package.json
    vite.config.js
```

**Why this structure?** In professional projects, code is separated by responsibility:

- **models/** -- data shape (what does a User look like?)
- **controllers/** -- business logic (what happens when a request comes in?)
- **routes/** -- URL mapping (which URL calls which controller?)
- **services/** -- external integrations (Gemini API calls)
- **middlewares/** -- reusable request/response processors (error handling, validation)
- **config/** -- setup code that runs once at startup

## Data Model (MongoDB User Schema) -- 30+ Fields

The `users` collection stores comprehensive personal data across 7 categories:

**Identity**

- `firstName` (String, required) -- e.g. "Priya"
- `lastName` (String, required) -- e.g. "Sharma"
- `email` (String, unique) -- e.g. "[priya.sharma@email.com](mailto:priya.sharma@email.com)"
- `phone` (String) -- e.g. "+91-9876543210"
- `gender` (String, enum: male / female / non-binary / other)
- `dateOfBirth` (Date, required) -- e.g. "1995-03-15"
- `age` (Number) -- auto-calculated from DOB via virtual/pre-save hook

**Physical**

- `heightCm` (Number) -- height in centimeters, e.g. 165
- `weightKg` (Number) -- weight in kilograms, e.g. 72
- `bmi` (Number) -- auto-calculated: weight / (height/100)^2
- `bmiCategory` (String) -- auto-set: underweight / normal / overweight / obese
- `bloodGroup` (String, enum: A+ / A- / B+ / B- / AB+ / AB- / O+ / O-)
- `eyeColor` (String) -- e.g. "brown"
- `hairColor` (String) -- e.g. "black"

**Location**

- `address.street` (String) -- e.g. "42 MG Road"
- `address.city` (String) -- e.g. "Bangalore"
- `address.state` (String) -- e.g. "Karnataka"
- `address.country` (String) -- e.g. "India"
- `address.zipCode` (String) -- e.g. "560001"
- `coordinates.latitude` (Number) -- e.g. 12.9716
- `coordinates.longitude` (Number) -- e.g. 77.5946

**Lifestyle**

- `religion` (String) -- e.g. "Hindu", "Muslim", "Christian", "Sikh", etc.
- `foodPreference` (String, enum: vegetarian / non-vegetarian / vegan / eggetarian / pescatarian)
- `smokingStatus` (String, enum: never / former / occasional / regular)
- `drinkingStatus` (String, enum: never / social / moderate / heavy)
- `exerciseFrequency` (String, enum: never / rarely / weekly / daily)
- `sleepHoursPerDay` (Number) -- e.g. 7
- `hobbies` (Array of Strings) -- e.g. ["reading", "cricket", "cooking"]

**Professional**

- `occupation` (String) -- e.g. "Software Engineer"
- `company` (String) -- e.g. "Infosys"
- `annualIncomeUSD` (Number) -- e.g. 45000
- `educationLevel` (String, enum: high-school / bachelors / masters / doctorate / other)

**Social**

- `maritalStatus` (String, enum: single / married / divorced / widowed)
- `numberOfChildren` (Number) -- e.g. 2
- `languages` (Array of Strings) -- e.g. ["Hindi", "English", "Kannada"]

**Meta**

- `createdAt` (Date, auto)
- `updatedAt` (Date, auto)

This gives Gemini 30+ dimensions to answer queries like:

- "obese users who don't exercise"
- "vegetarians in Mumbai earning over 50k"
- "smokers over 40 with BMI above 30"
- "married women with masters degree"
- "users who sleep less than 5 hours and drink heavily"

## How the AI Query Flow Works

1. User types: *"show me users who are obese or going to be"*
2. Frontend sends `POST /api/query` with `{ prompt: "..." }`
3. Backend controller receives the request, validates it
4. Controller calls `geminiService.generateQuery(prompt)` which:
  - Builds a meta-prompt containing the full schema and field descriptions
  - Instructs Gemini to return ONLY valid MongoDB query JSON
  - Parses and sanitizes the response
5. Controller executes `User.find(parsedQuery)` against MongoDB
6. Results are sent back as a JSON array
7. Frontend renders user cards with key details

## BE Steps (Guided -- You Build)

Each step will be given to you one at a time with:

- What to do and why
- The exact commands to run
- The code to write with line-by-line explanation
- What to verify before moving to the next step

**Step 1** -- Initialize project and install dependencies
**Step 2** -- Create .env and config files
**Step 3** -- Create the User model
**Step 4** -- Write the seed script
**Step 5** -- Create the Express server
**Step 6** -- Create routes and controllers
**Step 7** -- Build the Gemini service
**Step 8** -- Add error handling and validation

## FE (AI Builds)

I will build the complete frontend:

- React + Vite (JavaScript, no TypeScript)
- Component-based architecture with CSS modules
- Custom hooks for API communication
- Axios for HTTP requests
- Responsive card grid layout
- Loading, empty, and error states
- Clean, modern UI

## Environment Setup

You will need:

1. **MongoDB** -- local install or free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
2. **Google Gemini API key** -- free at [Google AI Studio](https://aistudio.google.com/apikey)
3. **Node.js 18+** -- [nodejs.org](https://nodejs.org)

