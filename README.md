# Live Reviews

# Getting Started

Requires Node 20.19+ (or 22.12+) and MongoDB.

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

Live Reviews allows users to add, edit, remove and view reviews with live feeding.

- REST APIs for CRUD on reviews (id, title, content, date-time)
- WebSocket broadcast when a review is added, edited or deleted
- List view (`/`): live table with #, Title, Content, Date-time, Edit, Delete, latest first
- New review (`/new`): title, content, Save, Reset, Cancel
- Edit review (`/:id`): same component, pre-filled, with Delete

# Completed

- REST APIs for CRUD, stored in MongoDB
- Socket.IO broadcast on add, edit and delete
- Live list view, latest created first
- New and edit review pages with Save, Reset, Cancel and Delete