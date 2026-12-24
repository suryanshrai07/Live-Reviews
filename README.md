# Live Reviews

## Tech Stack

MongoDB, Express, React (Vite), Node.js and Socket.IO

# Getting Started

Requirements: Node.js 20.19+ (or 22.12+) and MongoDB running locally, or a MongoDB Atlas connection string.

```
# after cloning the repo

cd backend
cp .env.example .env   # set MONGO_URI if needed
npm i
npm start

# new terminal

cd frontend
npm i
npm run dev
```

Open http://localhost:5173

# Problem Statement

Live Reviews allows users to add, edit and remove reviews, and view all reviews with live feeding.

**Backend**

- Use any DB and Node.js framework
- REST APIs to perform CRUD operations on reviews
- Store each review with id, title, content and date-time
- WebSocket broadcast whenever a review is added, edited or deleted

**Frontend**

- List view (`/`): button to create a review, and a live table with #, Title, Content, Date-time, Edit and Delete, latest first
- New review (`/new`): title input, content textarea, Save, Reset and Cancel buttons
- Edit review (`/:id`): same component as New Review, pre-filled, with a Delete button
- No CSS frameworks or inline styles

**Nice to have**

- Highlight added (green), edited (blue) and deleted (red) reviews for 3 seconds
- Snackbar with undo for 5 seconds after deletion
- Unit testing
- Sorting by title and date-time
- Search

# Completed

**Must haves**

- REST APIs for CRUD operations, stored in MongoDB
- Each review has id, title, content and date-time
- Socket.IO broadcast on add, edit and delete
- Live list view with latest created review first
- New review page with Save, Reset and Cancel
- Edit review page with pre-filled fields and Delete

**Nice to have**

- Green, blue and red highlights for added, edited and deleted reviews
- Snackbar for 5 seconds after deleting, with undo