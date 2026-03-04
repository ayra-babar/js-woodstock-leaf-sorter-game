var message = 'CSC-317 node/express app \n'
         + 'This uses nodeJS, express, and express.static\n'
         + 'to \"serve\" the files in the ./public/ dir!\n';

var express = require('express');   // loads/imports the express library/module, which makes building web servers in node.js easy
var app = express();    // creates an express app object, the actual running web server
var port = 3001;    // sets the port number, the 'door' to the server

var path = require('path');     // loads/imports node's path module, which helps work safely with file & folder paths
var StaticDirectory = path.join(__dirname, 'public');   // create an absolute path to the 'public' folder so express knows where to serve static files from 
app.use(express.static(StaticDirectory));   // tell express to serve all static files (HTML, CSS, JS, images) from the 'public' folder 

/* starts the web server and tells it to listen for requests on the given port
   print the message on the terminal to show that the server was established
*/
app.listen(port, () => {
    console.log(`Listening on http://127.0.0.1:${port}/`);
});

console.log(message);   // print the message to describe what this file is all about

/*The message prints first because it’s part of the synchronous main flow, 
while app.listen() runs asynchronously and only logs once the server setup finishes.*/