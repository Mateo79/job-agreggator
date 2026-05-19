require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const helmet = require("helmet");
const validator = require("validator");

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
  "https://GitYourJob.com"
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
  let { surname, name, email, password } = req.body;

  if (!surname || !name || !email || !password) {
    return res.status(400).json({ msg: "Champs manquants" });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ msg: "Email invalide" });
  }

  if (!validator.isLength(password, { min: 8 })) {
    return res.status(400).json({ msg: "Mot de passe trop court (min 6)" });
  }

  if (!validator.isLength(surname, { min: 2 }) || !validator.isLength(name, { min: 2 })) {
    return res.status(400).json({ msg: "Nom/prénom trop court" });
  }

  surname = validator.escape(surname.trim());
  name = validator.escape(name.trim());
  email = validator.normalizeEmail(email);

  connection.query(
    "SELECT id FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      if (results.length > 0) {
        return res.status(400).json({ msg: "Email déjà utilisé" });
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
  let { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: "Champs manquants" });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ msg: "Email invalide" });
  }

  email = validator.normalizeEmail(email);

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

app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
 
  if (isNaN(id)) {
    return res.status(400).json({ msg: "ID invalide" });
  }
 
  const query = `
    SELECT
      offres.*,
      entreprises.name     AS company_name,
      entreprises.location AS company_location,
      entreprises.sectors  AS company_sectors,
      entreprises.company_type AS company_type
    FROM offres
    LEFT JOIN entreprises ON offres.company_id = entreprises.id
    WHERE offres.id = ?
    LIMIT 1
  `;
 
  connection.query(query, [id], (err, results) => {
    if (err) {
      console.error("Erreur SQL /posts/:id :", err.message);
      return res.status(500).json({ msg: "Erreur serveur", detail: err.message });
    }
 
    if (results.length === 0) {
      return res.status(404).json({ msg: "Offre introuvable" });
    }
 
    res.json(results[0]);
  });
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

app.get("/apply/:offre_id", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const offre_id = parseInt(req.params.offre_id, 10);
 
  if (isNaN(offre_id)) return res.status(400).json({ msg: "offre_id invalide" });
 
  connection.query(
    "SELECT apply_count, applied FROM user_interactions WHERE user_id = ? AND offre_id = ?",
    [userId, offre_id],
    (err, rows) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });
 
      if (rows.length === 0) {
        return res.json({ apply_count: 0, applied: false });
      }
 
      res.json({ apply_count: rows[0].apply_count, applied: rows[0].applied });
    }
  );
});

const Max_apply = 3;
app.post("/apply", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const { offre_id } = req.body;
 
  if (!offre_id || isNaN(parseInt(offre_id, 10))) {
    return res.status(400).json({ msg: "offre_id invalide" });
  }

  connection.query(
    "SELECT id FROM offres WHERE id = ?",
    [offre_id],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });
      if (results.length === 0) return res.status(404).json({ msg: "Offre introuvable" });

      connection.query(
        "SELECT apply_count FROM user_interactions WHERE user_id = ? AND offre_id = ?",
        [userId, offre_id],
        (err, rows) => {
          if (err) return res.status(500).json({ msg: "Erreur serveur" });
 
          const current = rows.length > 0 ? rows[0].apply_count : 0;
 
          if (current >= Max_apply) {
            return res.status(429).json({
              msg: "Limite atteinte",
              apply_count: current,
              max: Max_apply,
            });
          }

          connection.query(
            `INSERT INTO user_interactions (user_id, offre_id, applied, apply_count)
             VALUES (?, ?, true, 1)
             ON DUPLICATE KEY UPDATE
               applied = true,
               apply_count = apply_count + 1`,
            [userId, offre_id],
            (err) => {
              if (err) {
                console.error("Erreur SQL /apply :", err.message);
                return res.status(500).json({ msg: "Erreur serveur" });
              }
              res.status(201).json({
                msg: "Candidature enregistrée",
                apply_count: current + 1,
                max: Max_apply,
              });
            }
          );
        }
      );
    }
  );
});



app.listen(port, "0.0.0.0", () => {
  console.log("Serveur lancé sur le port " + port);
});