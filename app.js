// Import the express module
import express from 'express';

// Create an instance of an Express application
const app = express();

// Define the port number where the server will listen
const PORT = 3000;

// Define the root path ('/')
app.get('/', (req, res) => {

  // Send text as a response to the client
  res.send('Hola, Mundo!');
});

// Start the server and tell it to listen on the port specified above
app.listen(PORT, () => {
  console.log(`Server is running at 
    http://localhost:${PORT}`);
});

