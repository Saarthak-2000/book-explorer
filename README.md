<<<<<<< HEAD
# 📚 Book Explorer – Discover Your Next Read

A responsive book discovery web application built using Node.js, Express.js, EJS, and Axios. Users can search for books by title, explore book covers, view author information and publication years, and access book details through Open Library.

The application integrates the Open Library Search API to retrieve real-time book data and dynamically display search results.

## 🚀 Features

- Search books by title or keyword
- Retrieve book data from the Open Library API
- Display book covers where available
- Display book titles, authors, and publication years
- Open book records on Open Library
- Dynamic rendering using EJS
- Error handling for API failures
- Empty search result handling
- Responsive design for mobile and desktop
- No API key required for basic book searches

## 🛠️ Technologies Used

- Node.js
- Express.js
- Axios
- EJS
- HTML5
- CSS3
- JavaScript
- Open Library Search API

## 📂 Project Structure

```text
book-explorer/
├── public/
│   └── style.css
├── views/
│   └── index.ejs
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd book-explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npm start
```

### 5. Open in browser

```text
http://localhost:3000
```

## 🔗 API Integration

This project uses the Open Library Search API to retrieve book information.

API endpoint:

```text
https://openlibrary.org/search.json
```

Example request:

```text
https://openlibrary.org/search.json?title=harry+potter&limit=12
```

The application retrieves and displays available information such as book titles, authors, publication years, and cover identifiers.

## 📖 Application Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Display the homepage |
| GET | `/search?query=bookname` | Search books through the API |

## 🧠 Learning Objectives

- Integrating public APIs into web applications
- Making HTTP requests using Axios
- Creating server-side routes using Express.js
- Handling asynchronous JavaScript using async/await
- Rendering dynamic pages with EJS
- Handling API errors using try/catch
- Organizing a Node.js project
- Building responsive interfaces using CSS

## ⚠️ Error Handling

The application handles:

- Empty search queries
- No matching books
- API request failures
- API request timeouts
- Invalid routes

## 🌱 Future Improvements

- Add genre-based search
- Add author-based search
- Add pagination
- Add book details page
- Add favorites or bookmarks
- Add sorting and filtering
- Improve search experience

## 👨‍💻 Author

Developed as a Web Development Capstone Project to practice API integration, backend development, and dynamic web rendering using Node.js, Express.js, Axios, and EJS.
=======
# book-explorer
>>>>>>> 88e6c9eb4eb778615a803b641f8775eace7637a9
