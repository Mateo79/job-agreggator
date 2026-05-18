require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const helmet = require("helmet");

const app = express();
const port = process.env.ROUTES_PORT || 3000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET manquant !");
}

app.use(helmet({
  contentSecurityPolicy: false
}));

const allowedOrigins = [
  "http://localhost:5173",
  "https://tonsite.com"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

let connection;

function createConnectionWithRetry() {
  connection = mysql.createConnection({
    host: process.env.DB_HOST || "db",
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "Job_Aggregator_AinCrad",
  });

  connection.connect((err) => {
    if (err) {
      console.error("MySQL KO, retry...", err.code);
      setTimeout(createConnectionWithRetry, 5000);
    } else {
      console.log("MySQL OK");
    }
  });

  connection.on("error", (err) => {
    console.error("MySQL error:", err.code);
    if (err.code === "PROTOCOL_CONNECTION_LOST") {
      createConnectionWithRetry();
    }
  });
}

createConnectionWithRetry();

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

app.post("/register", (req, res) => {
  const { surname, name, email, password } = req.body;

  if (!surname || !name || !email || !password) {
    return res.status(400).json({ msg: "Champs manquants" });
  }

  connection.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      if (results.length > 0) {
        return res.status(400).json({ msg: "Email déjà pris" });
      }

      bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        connection.query(
          "INSERT INTO users (surname, name, email, password, roles) VALUES (?, ?, ?, ?, 'user')",
          [surname, name, email, hashedPassword],
          (err, result) => {
            if (err) return res.status(500).json({ msg: "Erreur serveur" });

            const token = jwt.sign(
              { id: result.insertId },
              process.env.JWT_SECRET,
              { expiresIn: "24h" }
            );

            res.status(201).json({ token });
          }
        );
      });
    }
  );
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: "Champs manquants" });
  }

  connection.query(
    "SELECT id, password FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      if (results.length === 0) {
        return res.status(401).json({ msg: "Identifiants invalides" });
      }

      const user = results[0];

      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        if (!isMatch) {
          return res.status(401).json({ msg: "Identifiants invalides" });
        }

        const token = jwt.sign(
          { id: user.id },
          process.env.JWT_SECRET,
          { expiresIn: "24h" }
        );

        res.json({ token });
      });
    }
  );
});

app.get("/admin", authenticateToken, (req, res) => {
  connection.query(
    "SELECT * FROM users WHERE roles = 'admin' AND id = ?",
    [req.user.id],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      if (results.length === 1) {
        return res.json({ msg: "Accès autorisé" });
      }

      res.status(403).json({ msg: "Accès refusé" });
    }
  );
});

app.get("/posts", (req, res) => {
  const query = `
    SELECT offres.*, entreprises.name AS company_name, entreprises.location AS company_location
    FROM offres
    LEFT JOIN entreprises ON offres.company_id = entreprises.id
  `;

  connection.query(query, (err, results) => {
    if (err) return res.status(500).json({ msg: "Erreur serveur" });
    res.json(results);
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log("Serveur lancé sur le port " + port);
});