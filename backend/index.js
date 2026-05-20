require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const helmet = require("helmet");
const validator = require("validator");
const crypto = require("crypto")

const streamTickets = new Map();
const app = express();
const port = process.env.ROUTES_PORT || 3000;

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET manquant !");
}

app.use(helmet({ contentSecurityPolicy: false }));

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

/* =======================
   MYSQL CONNECTION
======================= */
let connection;

function createConnectionWithRetry() {
  connection = mysql.createConnection({
    host: process.env.DB_HOST || "db",
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "jobdb",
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

/* =======================
   AUTH MIDDLEWARE
======================= */

function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.sendStatus(403);

    connection.query(
      "SELECT banned, token_version FROM users WHERE id = ?",
      [decoded.id],
      (err, results) => {
        if (err) return res.sendStatus(500);

        if (results.length === 0) return res.sendStatus(401);

        const dbUser = results[0];

        if (dbUser.banned) {
          return res.status(403).json({ msg: "Compte banni" });
        }
        
        if (decoded.tokenVersion !== dbUser.token_version) {
          return res.status(403).json({ msg: "Session expirée" });
        }

        req.user = decoded;
        next();
      }
    );
  });
}

function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ msg: "Accès refusé" });
    }
    next();
  };
}

function requireRoles(roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ msg: "Accès refusé" });
    }
    next();
  };
}

/* =======================
   REGISTER
======================= */
app.post("/register", (req, res) => {
  let { surname, name, email, password } = req.body;

  if (!surname || !name || !email || !password) {
    return res.status(400).json({ msg: "Champs manquants" });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({ msg: "Email invalide" });
  }

  if (!validator.isLength(password, { min: 8 })) {
    return res.status(400).json({ msg: "Mot de passe trop court" });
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
              {
                id: result.insertId,
                role: "user",
                tokenVersion: 0
              },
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

/* =======================
   LOGIN
======================= */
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
    "SELECT id, password, roles, banned, token_version FROM users WHERE email = ?",
    [email],
    (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      if (results.length === 0) {
        return res.status(401).json({ msg: "Identifiants invalides" });
      }

      const user = results[0];

      if (user.banned) {
        return res.status(403).json({ msg: "Compte banni" });
      }

      bcrypt.compare(password, user.password, (err, isMatch) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        if (!isMatch) {
          return res.status(401).json({ msg: "Identifiants invalides" });
        }

        const token = jwt.sign(
          {
            id: user.id,
            role: user.roles,
            tokenVersion: user.token_version
          },
          process.env.JWT_SECRET,
          { expiresIn: "24h" }
        );

        res.json({ token });
      });
    }
  );
});

/* =======================
   ADMIN ROUTES
======================= */

const { exec } = require("child_process");
const path = require("path");

app.get("/admin", authenticateToken, requireRole("admin"), (req, res) => {
  res.json({ msg: "Accès autorisé" });
});

app.put(
  "/admin/user/:id/role",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const userId = req.params.id;
    const { role } = req.body;

    const allowedRoles = ["user", "company", "admin"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ msg: "Rôle invalide" });
    }

    connection.query(
      "UPDATE users SET roles = ? WHERE id = ?",
      [role, userId],
      (err) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        res.json({ msg: "Rôle mis à jour" });
      }
    );
  }
);

app.post("/admin/run-data-script", authenticateToken, requireRole("admin"), (req, res) => {
  const scriptPath = path.join(__dirname, "Data", "Data.py");
  const child = exec(`python3 "${scriptPath}"`);
  res.json({ msg: "Script lancé en arrière-plan" });

  child.on("exit", (code) => {
    console.log("Script terminé, code:", code);
  });
  child.stderr.on("data", (data) => {
    console.error("Script stderr:", data);
  });
});

app.post("/admin/stream-ticket", authenticateToken, requireRole("admin"), (req, res) => {
  const ticket = crypto.randomBytes(16).toString("hex");
  streamTickets.set(ticket, { userId: req.user.id, role: req.user.role });
  setTimeout(() => streamTickets.delete(ticket), 5000);
  res.json({ ticket });
});

app.get("/admin/run-data-script/stream", (req, res) => {
  const ticket = req.query.ticket;
  const user = streamTickets.get(ticket);

  if (!user || user.role !== "admin") return res.sendStatus(401);
  streamTickets.delete(ticket);

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.flushHeaders();

  const scriptPath = path.join(__dirname, "Data", "Data.py");
  const child = exec(`python3 -u "${scriptPath}"`);

  child.stdout.on("data", (data) => {
    res.write(`data: ${JSON.stringify({ log: data.trim() })}\n\n`);
  });
  child.stderr.on("data", (data) => {
    res.write(`data: ${JSON.stringify({ error: data.trim() })}\n\n`);
  });
  child.on("exit", (code) => {
    res.write(`data: ${JSON.stringify({ done: true, code })}\n\n`);
    res.end();
  });
});

app.get(
  "/admin/stats",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const query = `
      SELECT
        (SELECT COUNT(*) FROM users) AS total_users,
        (SELECT COUNT(*) FROM offres) AS total_offres,
        (SELECT COUNT(*) FROM user_interactions) AS total_applications,
        (
          SELECT ROUND(
            (
              SELECT COUNT(*) 
              FROM user_interactions 
              WHERE status = 'accepted'
            ) / NULLIF(
              (SELECT COUNT(*) FROM user_interactions),
              0
            ) * 100,
            2
          )
        ) AS conversion_rate
    `;

    connection.query(query, (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ msg: "Erreur serveur" });
      }

      res.json(results[0]);
    });
  }
);

app.get(
  "/admin/users",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const { search = "", role, page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;

    let query = "SELECT id, name, surname, email, roles, banned FROM users WHERE 1=1";
    let params = [];
    if (search) {
      query += " AND (name LIKE ? OR surname LIKE ? OR email LIKE ?)";
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (role) {
      query += " AND roles = ?";
      params.push(role);
    }

    query += " ORDER BY id DESC LIMIT ? OFFSET ?";
    params.push(Number(limit), Number(offset));

    connection.query(query, params, (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ msg: "Erreur serveur" });
      }

      res.json(results);
    });
  }
);

app.put(
  "/admin/user/:id/ban",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const userId = req.params.id;

    connection.query(
      "SELECT roles FROM users WHERE id = ?",
      [userId],
      (err, results) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        if (results.length === 0) {
          return res.status(404).json({ msg: "Utilisateur introuvable" });
        }

        const user = results[0];

        if (user.roles === "admin") {
          return res.status(403).json({
            msg: "Impossible de bannir un administrateur",
          });
        }

        connection.query(
          "UPDATE users SET banned = 1, token_version = token_version + 1 WHERE id = ?",
          [userId],
          (err) => {
            if (err) return res.status(500).json({ msg: "Erreur serveur" });

            res.json({ msg: "Utilisateur banni" });
          }
        );
      }
    );
  }
);

app.put(
  "/admin/user/:id/unban",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const userId = req.params.id;

    connection.query(
      "UPDATE users SET banned = 0 WHERE id = ?",
      [userId],
      (err) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        res.json({ msg: "Utilisateur débanni" });
      }
    );
  }
);

app.get(
  "/admin/offres",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const offset = (page - 1) * limit;

    let query = `
      SELECT offres.*, entreprises.name AS company_name, entreprises.location AS company_location
      FROM offres
      LEFT JOIN entreprises ON offres.company_id = entreprises.id
      WHERE 1=1
    `;

    const params = [];

    if (search) {
      query += `
        AND (
          offres.title LIKE ?
          OR entreprises.name LIKE ?
        )
      `;
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ` ORDER BY offres.id DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    connection.query(query, params, (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });
      res.json(results);
    });
  }
);

app.get(
  "/admin/offres/count",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const search = req.query.search || "";

    let query = `
      SELECT COUNT(*) AS total
      FROM offres
      LEFT JOIN entreprises ON offres.company_id = entreprises.id
      WHERE 1=1
    `;

    const params = [];

    if (search) {
      query += `
        AND (
          offres.title LIKE ?
          OR entreprises.name LIKE ?
        )
      `;
      params.push(`%${search}%`, `%${search}%`);
    }

    connection.query(query, params, (err, results) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });
      res.json(results[0]);
    });
  }
);

app.delete(
  "/admin/offres/:id",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const offreId = req.params.id;

    connection.query(
      "DELETE FROM offres WHERE id = ?",
      [offreId],
      (err, result) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        if (result.affectedRows === 0) {
          return res.status(404).json({ msg: "Offre introuvable" });
        }

        res.json({ msg: "Offre supprimée" });
      }
    );
  }
);

app.get(
  "/admin/applications",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const { status, search = "", page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;

    let baseQuery = `
      FROM user_interactions ui
      JOIN users ON ui.user_id = users.id
      JOIN offres ON ui.offre_id = offres.id
      LEFT JOIN entreprises ON offres.company_id = entreprises.id
      WHERE 1=1
    `;

    const params = [];

    if (status) {
      baseQuery += " AND ui.status = ?";
      params.push(status);
    }

    if (search) {
      baseQuery += `
        AND (
          users.name LIKE ?
          OR users.surname LIKE ?
          OR users.email LIKE ?
          OR offres.title LIKE ?
          OR entreprises.name LIKE ?
        )
      `;
      params.push(
        `%${search}%`,
        `%${search}%`,
        `%${search}%`,
        `%${search}%`,
        `%${search}%`
      );
    }

    const dataQuery = `
      SELECT 
        ui.id,
        ui.status,
        ui.apply_count,
        ui.created_at,

        users.name,
        users.surname,
        users.email,

        offres.title,
        entreprises.name AS company_name

      ${baseQuery}
      ORDER BY ui.created_at DESC
      LIMIT ? OFFSET ?
    `;

    const countQuery = `
      SELECT COUNT(*) as total
      ${baseQuery}
    `;

    connection.query(
      dataQuery,
      [...params, Number(limit), Number(offset)],
      (err, data) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        connection.query(countQuery, params, (err2, countRes) => {
          if (err2) return res.status(500).json({ msg: "Erreur serveur" });

          res.json({
            data,
            total: countRes[0].total,
          });
        });
      }
    );
  }
);

app.delete(
  "/admin/applications/:id",
  authenticateToken,
  requireRole("admin"),
  (req, res) => {
    const id = req.params.id;

    connection.query(
      "DELETE FROM user_interactions WHERE id = ?",
      [id],
      (err, result) => {
        if (err) return res.status(500).json({ msg: "Erreur serveur" });

        if (result.affectedRows === 0) {
          return res.status(404).json({ msg: "Candidature introuvable" });
        }

        res.json({ msg: "Candidature supprimée" });
      }
    );
  }
);

/* =======================
   POSTS
======================= */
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

app.get("/posts/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ msg: "ID invalide" });
  }

  const query = `
    SELECT offres.*, entreprises.name AS company_name
    FROM offres
    LEFT JOIN entreprises ON offres.company_id = entreprises.id
    WHERE offres.id = ?
    LIMIT 1
  `;

  connection.query(query, [id], (err, results) => {
    if (err) return res.status(500).json({ msg: "Erreur serveur" });

    if (results.length === 0) {
      return res.status(404).json({ msg: "Offre introuvable" });
    }

    res.json(results[0]);
  });
});

/* =======================
   APPLY SYSTEM
======================= */
const Max_apply = 3;

app.get("/apply/:offre_id", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const offre_id = parseInt(req.params.offre_id, 10);

  if (isNaN(offre_id)) {
    return res.status(400).json({ msg: "offre_id invalide" });
  }

  connection.query(
    "SELECT apply_count FROM user_interactions WHERE user_id = ? AND offre_id = ?",
    [userId, offre_id],
    (err, rows) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      if (rows.length === 0) {
        return res.json({ apply_count: 0, applied: false });
      }

      res.json({
        apply_count: rows[0].apply_count,
        applied: rows[0].applied
      });
    }
  );
});

app.post("/apply", authenticateToken, (req, res) => {
  const userId = req.user.id;
  const { offre_id } = req.body;

  connection.query(
    "SELECT apply_count FROM user_interactions WHERE user_id = ? AND offre_id = ?",
    [userId, offre_id],
    (err, rows) => {
      if (err) return res.status(500).json({ msg: "Erreur serveur" });

      const current = rows.length > 0 ? rows[0].apply_count : 0;

      if (current >= 3) {
        return res.status(429).json({
          msg: "Limite atteinte",
          apply_count: current,
          max: 3,
        });
      }

      connection.query(
        `INSERT INTO user_interactions (user_id, offre_id, status, apply_count)
         VALUES (?, ?, 'pending', 1)
         ON DUPLICATE KEY UPDATE
           status = 'pending',
           apply_count = apply_count + 1`,
        [userId, offre_id],
        (err) => {
          if (err) return res.status(500).json({ msg: "Erreur serveur" });

          res.status(201).json({
            msg: "Candidature enregistrée",
            apply_count: current + 1,
            max: 3,
          });
        }
      );
    }
  );
});

app.get("/applications", authenticateToken, (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      user_interactions.offre_id,
      offres.title,
      entreprises.name AS company,
      user_interactions.status,
      user_interactions.apply_count,
      user_interactions.created_at
    FROM user_interactions
    JOIN offres ON user_interactions.offre_id = offres.id
    LEFT JOIN entreprises ON offres.company_id = entreprises.id
    WHERE user_interactions.user_id = ?
    ORDER BY user_interactions.created_at DESC
    LIMIT 10
  `;

  connection.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({
        msg: "Erreur serveur",
      });
    }
    return res.json(results);
  });
});

app.get("/dashboard/stats", authenticateToken, (req, res) => {
  const userId = req.user.id;

  const query = `
    SELECT 
      COUNT(*) AS applications,
      SUM(CASE WHEN status = 'interview' THEN 1 ELSE 0 END) AS interviews,
      SUM(CASE WHEN status = 'accepted' THEN 1 ELSE 0 END) AS offers,
      SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) AS rejected
    FROM user_interactions
    WHERE user_id = ?
  `;

  connection.query(query, [userId], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ msg: "Erreur serveur" });
    }

    res.json(results[0]);
  });
});

/* =======================
   START SERVER
======================= */
app.listen(port, "0.0.0.0", () => {
  console.log("Serveur lancé sur le port " + port);
});