// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();


// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});
const isInvalidDate = (date) => date.toUTCString() === "Invalid Date"

// your first API endpoint... 
app.get("/api/:date?", function (req, res) {
  let dateString = req.params.date;
  let date;

  if (!dateString) {
    // ✅ No parameter → use current date/time
    date = new Date();
  } else {
    // Try parsing normal date string
    date = new Date(dateString);
    if (date.toUTCString() === "Invalid Date") {
      // If parsing fails, try treating it as a unix timestamp
      let intVal = parseInt(dateString);
      date = new Date(intVal);
    }
  }

  if (date.toUTCString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // ✅ Always return unix and utc
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});



// Listen on port 5000 with host 0.0.0.0 for Replit environment
var port = process.env.PORT || 5000;
var host = '0.0.0.0';
var listener = app.listen(port, host, function () {
  console.log('Your app is listening on ' + host + ':' + port);
});
