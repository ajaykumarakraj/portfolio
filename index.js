const express = require("express");
const mysql = require("mysql");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");
const app = express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

// Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "contact_form"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

// POST Route
app.post("/submit-form", (req, res) => {
  const { name, email, message } = req.body;

  // Save in Database
  const sql = "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err) => {
    if (err) return res.status(500).send("Database Error");

    // Email Sending Setup
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: "ajayrajpootofficial1234@gmail.com",
        pass: "mpgahlpfyocqzomk" // App Password
      },
      tls: {
        rejectUnauthorized: false
      }
    });

    const mailOptions = {
      from: "ajayrajpootofficial1234@gmail.com",
      to: "ajayrajpootofficial1234@gmail.com", // where you will receive the message
      replyTo: email,
      subject: "New Contact Form Message",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    // Send Mail
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.log("EMAIL ERROR: ", error);
        return res.status(500).send("Email Error");
      }
      return res.status(200).send("Form Submitted Successfully ✅ and Email Sent");
    });
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
