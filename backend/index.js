require("dotenv").config();

const express = require("express") 
const mysql = require("mysql2") 
const port = process.env.ROUTES_PORT || 3000
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken');

const app = express() 
const cors = require('cors');

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json()) 

let connection;

function createConnectionWithRetry() {
  connection = mysql.createConnection({
    host: process.env.DB_HOST || 'db',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "Job_Aggregator_AinCrad",
  });

  connection.connect((err) => {
    if (err) {
      console.error('MySQL KO, retry...', err.code);
      setTimeout(createConnectionWithRetry, 5000);
    } else {
      console.log('MySQL OK');
    }
  });

  connection.on('error', (err) => {
    console.error("MySQL error:", err.code);

    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      createConnectionWithRetry();
    }
  });
}

createConnectionWithRetry();

app.post('/register', (req, res) => {

    const { surname, name, email, password } = req.body;

    if (!surname || !name || !email || !password) {
        return res.status(400).json({
            msg: "Veuillez renseigner tous les champs"
        });
    }

    connection.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    msg: "Erreur base de données"
                });
            }
            if (results.length > 0) {
                return res.status(400).json({
                    msg: "Email déjà pris"
                });
            }
            bcrypt.hash(password, 10, (err, hashedPassword) => {
                if (err) {
                    return res.status(500).json({
                        msg: "Erreur hash mot de passe"
                    });
                }
                connection.query(
                    "INSERT INTO users (surname, name, email, password, roles) VALUES (?, ?, ?, ?, 'user')",
                    [surname, name, email, hashedPassword],
                    (err, result) => {
                        if (err) {
                            return res.status(500).json({
                                msg: "Erreur insertion"
                            });
                        }
                        const token = jwt.sign(
                            { id: result.insertId },
                            process.env.JWT_SECRET,
                            { expiresIn: "24h" }
                        );
                        return res.status(201).json({
                            msg: "Utilisateur créé",
                            token
                        });
                    }
                );
            });
        }
    );
});

app.post('/login', (req, res) => {
    const {email, password} = req.body;

    if (!email || !password) return res.status(400).json({ msg: "Renseigner tous les champs !" });

    connection.query("SELECT id, email, password FROM users WHERE email = ?", [email], (err, results) => {
        if (err) return res.status(500).json({ msg: "Erreur interne", err });

        if (results.length === 0) return res.status(401).json({ msg: "Email ou Mot de passe incorrecte" });

        const user = results[0];

        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err) return res.status(500).json({ msg: "Erreur interne" });

            else if (!isMatch) return res.status(401).json({ msg: "Mot de passe incorrecte" });
            
            else {
                const secret = process.env.JWT_SECRET;
                if (!secret) return res.status(500).json({ msg: "Erreur interne" });

                const token = jwt.sign({id: user.id}, secret, {expiresIn: "24h"});

                return res.status(200).json({token});
            }
        });
    });
});

app.post('/logout', (req, res) => {
    res.send("Logout successful");
});

function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

app.get("/admin", authenticateToken, (req, res) => {
    const userId = req.user.id;
    connection.query("SELECT * FROM users WHERE roles = 'admin' AND id = ?", [userId], (err, results) => {
        if (err) return res.status(500).json({msg: "Erreur base de données", erreur: err});

        if (results.length === 1) return res.status(200).json({msg: "Accès admin autorisé"});

        return res.status(404).json({msg: "Tu ne peux pas faire ça"});
    })
});

app.get("/posts", (req, res) => {
  const query = `
    SELECT offres.*, entreprises.name AS company_name, entreprises.location AS company_location
    FROM offres
    LEFT JOIN entreprises ON offres.company_id = entreprises.id
  `;
  connection.query(query, (err, results) => {
    if (err) {
      console.error("Erreur SQL /posts :", err);
      return res.status(500).json({ msg: "Erreur base de données", erreur: err });
    }
    return res.status(200).json(results);
  });
});

app.post("/offers", authenticateToken, (req, res) => {
    const {title, description, create_at, country, remote_days, remote_frequency, experience, 
        salary_min, salary_max, salary_currency, reccurence, type_alegoria, english_name, french_name, skills} = req.body;
    const userId = req.user.id;
    let date = new Date();
    
    if (!title || !country || !remote_days || !remote_frequency) return res.status(400).json({ msg: "Renseigner tous les champs obligatoire!" });

    connection.query("INSERT INTO offres (user_id, title, description, created_at, published_at, country, remote_days, remote_frequency, experience, salary_min, salary_max, salary_currency, recurrence, type_alegoria, english_name, french_name, skills) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", 
        [userId , title, description || null, create_at || null, date, country, remote_days, remote_frequency, experience || null,
        salary_min || null, salary_max || null, salary_currency || null, reccurence || null, type_alegoria || null, english_name || null, 
        french_name || null, skills || null], (err) => { 
            if (err) return res.status(500).json({msg : "Erreur base de données", err});
            
            return res.status(200).json({msg: "Offre ajoutée"});
    })
});

app.get("/getsettings", authenticateToken, (req, res) => {
    const userId = req.user.id;

    connection.query(
        "SELECT * FROM user_settings WHERE user_id = ?",
        [userId],
        (err, results) => {
            if (err) {
                return res.status(500).json({
                    msg: "Erreur base de données",
                    err
                });
            }

            if (results.length === 0) {
                return res.status(200).json({
                    bio: "",
                    min_salary: 0,
                    locations: []
                });
            }

            const settings = results[0];

            return res.status(200).json({
                bio: settings.bio || "",
                skills: settings.skills || "",
                min_salary: settings.min_salary || 0,
                locations: settings.locations
                    ? JSON.parse(settings.locations)
                    : []
            });
        }
    );
});

app.post("/savesettings", authenticateToken, (req, res) => {

    const userId = req.user.id;

    const {
        bio,
        locations,
        minSalary,
        skills
    } = req.body;

    console.log(req.body);

    connection.query(
        `
        INSERT INTO user_settings
        (user_id, bio, min_salary, locations, skills)

        VALUES (?, ?, ?, ?, ?)

        ON DUPLICATE KEY UPDATE
            bio = VALUES(bio),
            min_salary = VALUES(min_salary),
            locations = VALUES(locations),
            skills = VALUES(skills)
        `,
        [
            userId,
            bio || "",
            minSalary || 0,
            JSON.stringify(locations || []),
            skills || ""
        ],
        (err) => {

            if (err) {

                console.error("MYSQL SETTINGS ERROR :", err);

                return res.status(500).json({
                    msg: "Erreur insertion",
                    err
                });

            }

            return res.status(200).json({
                msg: "Settings sauvegardés"
            });

        }
    );

});

app.get("/recommendations", authenticateToken, (req, res) => {

  const userId = req.user.id;

  const query = `
    SELECT offres.*, entreprises.name AS company_name, entreprises.location AS company_location
    FROM offres
    LEFT JOIN entreprises ON offres.company_id = entreprises.id
  `;

  connection.query(query, (err, jobs) => {
    if (err) return res.status(500).json({ msg: "DB error" });

    connection.query(
      "SELECT * FROM user_settings WHERE user_id = ?",
      [userId],
      (err2, settings) => {

        const user = settings[0] || {};

        const enriched = jobs.map(job => {

          let score = 0;

          if (user.skills && job.skills) {
            const userSkills = user.skills.toLowerCase();
            const jobSkills = job.skills.toLowerCase();

            const overlap = userSkills.split(",")
              .filter(s => jobSkills.includes(s.trim())).length;

            score += overlap * 3;
          }
          if (user.min_salary && job.salary_min) {
            if (parseInt(job.salary_min) >= user.min_salary) {
              score += 2;
            }
          }
          if (user.locations && job.company_location) {
            if (job.company_location.includes(user.locations)) {
              score += 2;
            }
          }

          return {
            ...job,
            score
          };
        });

        res.json(enriched.sort((a, b) => b.score - a.score));
      }
    );
  });
});

app.listen(port, "0.0.0.0", () => { 
    console.log("Serveur est en ligne !") 
})

