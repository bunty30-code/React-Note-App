# React Notes Management Application (Week 3)

A responsive Notes Management web application built with **React.js (Vite)**, **React Hooks**, **React Router**, and **Local Storage** persistence.

## Features
- **Create, View, Edit, Delete Notes**: Full CRUD workflow across dedicated routes (`/`, `/new`, `/notes/:id`, `/edit/:id`).
- **Search & Category Filtering**: Real-time search across title, content, and category, plus category filter tabs (`All`, `Work`, `Study`, `Personal`, `Ideas`).
- **Pin Important Notes**: Pin/unpin notes so key notes stay at the top.
- **Local Storage Persistence**: Powered by a custom `useLocalStorage` hook so notes remain saved across refreshes.
- **Reusable Components & Hooks**: Modular architecture (`Navbar`, `SearchBar`, `NoteList`, `NoteCard`, `NoteForm`, `ConfirmModal`, `useNotes`, `useLocalStorage`).
- **Responsive UI**: Clean desktop and mobile layout built with CSS Flexbox and Grid.

## Tech Stack
- React.js (Vite)
- React Router (`react-router-dom`)
- JavaScript (ES6+), HTML5, CSS3

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```
