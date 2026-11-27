
/* =========================================================
   1. IMPORT REQUIRED MODULES
========================================================= */

// Import Express to create our web server and routes.
const express = require("express");

// Import Axios to make HTTP requests to the Open Library API.
const axios = require("axios");

// Import Path to manage file and folder paths.
const path = require("path");


/* =========================================================
   2. CREATE EXPRESS APPLICATION
========================================================= */

// Create an Express application.
const app = express();

// Define the port on which our server will run.
const PORT = 3000;


/* =========================================================
   3. CONFIGURE EJS
========================================================= */

// Set EJS as our view/template engine.
app.set("view engine", "ejs");

// Tell Express that EJS files are stored inside the views folder.
app.set("views", path.join(__dirname, "views"));


/* =========================================================
   4. SERVE STATIC FILES
========================================================= */

// Serve CSS, images, and other static files from public folder.
app.use(express.static(path.join(__dirname, "public")));


/* =========================================================
   5. HOME PAGE ROUTE
========================================================= */

// When a user opens the homepage, show the search interface.
app.get("/", (req, res) => {

  // Render index.ejs.
  // books is an empty array because no search has been performed.
  // query is an empty string for the search input.
  // error is null because there is no error.
  res.render("index", {
    books: [],
    query: "",
    error: null
  });

});


/* =========================================================
   6. BOOK SEARCH ROUTE
========================================================= */

// This route runs when the user submits the search form.
//
// Example:
// /search?query=harry+potter
app.get("/search", async (req, res) => {

  // Get the search text from the URL.
  // trim() removes extra spaces from the beginning and end.
  const query = (req.query.query || "").trim();

  // Create an empty array to store search results.
  let books = [];

  // Create a variable to store an error message if needed.
  let error = null;


  // Check if the user submitted an empty search.
  if (!query) {

    // Display a helpful message if the search is empty.
    error = "Please enter a book title or keyword.";

  } else {

    // Use try/catch to handle errors during the API request.
    try {

      // Send a GET request to Open Library using Axios.
      //
      // The search term is passed as a query parameter.
      // Axios automatically handles URL encoding.
      //
      // limit: 12 means we request up to 12 results.
      const response = await axios.get(
        "https://openlibrary.org/search.json",
        {
          params: {
            title: query,
            limit: 12
          },
          timeout: 10000
        }
      );

      // Extract the books from the API response.
      // Open Library returns the results inside the docs property.
      books = response.data.docs || [];

    } catch (err) {

      // Log the technical error in the terminal.
      console.error("Open Library API error:", err.message);

      // Show a user-friendly error on the website.
      error = "Unable to fetch books right now. Please try again.";

    }

  }


  // Render the EJS page with the search results.
  //
  // books contains the books returned by the API.
  // query contains the user's search term.
  // error contains an error message or null.
  res.render("index", {
    books: books,
    query: query,
    error: error
  });

});


/* =========================================================
   7. HANDLE UNKNOWN ROUTES
========================================================= */

// If a user opens a route that doesn't exist,
// display a simple 404 Not Found message.
app.use((req, res) => {

  // Set the HTTP status to 404 and send a message.
  res.status(404).send("Page not found.");

});


/* =========================================================
   8. START THE SERVER
========================================================= */

// Start the Express server on the selected port.
app.listen(PORT, () => {

  // Display a message in the terminal after the server starts.
  console.log(`Book Explorer running at http://localhost:${PORT}`);

});
