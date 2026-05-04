require("dotenv").config();

const express = require("express") 
const mysql = require("mysql2") 
const port = process.env.PORT || 5000
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken');

const app = express() 
app.use(express.json()) 

const connection = mysql.createConnection({
    host: "127.0.0.1", 
    port: 3306, 
    user: "root", 
    password: "root", 
    database: "node", 
}) 

connection.connect((err) => { 
    if (err){ 
        console.log("Erreur de connexion :", err.stack) 
        return; 
    } 

    console.log("Connexion réussie à la db !") 
}) 

// connection.query("SELECT * FROM users", (err, rows, fields) => { 
//     if (err) throw err; 
//     console.log("Les données sont :", rows) 
// }) 

app.post('/register', (req, res) => {   //routes post register, permet de créer un nouvel utilisateur 
    const {surname, name, email, password } = req.body;     //récupère les "futurs" infos de l'utilisateur

    if (!surname || !name || !email || !password) {     //S'il manque des infos necessaire informer l'utilisateur 
        return res.status(400).json({msg: "Veuillez renseigner tous les champs" }); 
    } 
    
    connection.query( //Vérifie que l'utilisateur n'existe pas déjà 
    "SELECT * FROM users WHERE email = ?", [email], (err, results) => { 
        if (err) { 
            return res.status(500).json({ msg: "DB error", error: err }); 
        } 

        if (results.length > 0) 
            return res.status(400).json({"msg": "Account already exists"}); 
        
        bcrypt.hash(password, 10, (err, hashedPassword) => {    //S'il existe pas encore crypter le mdp
            if (err) return res.status(500).json({ msg: "Hash error" });

            connection.query( //Et essayer d'ajouter le nouvelle utilisateur 
                "INSERT INTO users (surname, name, email, password, roles) VALUES (?, ?, ?, ?, 'user')", 
                [surname, name, email, hashedPassword], (err, result) => { 
                    if (err) return res.status(500).json({msg: "Erreur d'insertion", err});

                    const token = jwt.sign(
                        {email, name, surname},
                        process.env.JWT_SECRET,
                        { expiresIn: "24h" }
                    );

                    console.log("Yep c'est bon !") 
                    return res.status(201).json({msg : "Utilisateur crée", "token" : token});
            })
        }); 
    });
});

app.post('/login', (req, res) => {
    const {email, password} = req.body;

    if (!email || !password) {
        return res.status(400).json({ msg: "Bad parameter" });
    }

    connection.query(
        "SELECT id, email, password FROM users WHERE email = ?",
        [email],
        (err, results) => {
            if (err) {
                return res.status(500).json({ msg: "Internal server error", err });
            }

            if (results.length === 0){
                return res.status(401).json({ msg: "Invalid Credentials" });
            }

            const user = results[0];

            bcrypt.compare(password, user.password, (err, isMatch) => {
                if (err) {
                    return res.status(500).json({ msg: "Internal server error" });
                }

                else if (!isMatch) {
                    return res.status(401).json({ msg: "Invalid Credentials" });
                }
                
                else {
                    console.log("JWT_SECRET:", process.env.JWT_SECRET);
                    const secret = process.env.JWT_SECRET;
                        if (!secret) {
                            return res.status(500).json({ msg: "Erreur interne" });
                        }
        
                        const token = jwt.sign(
                            { id: user.id },
                            secret,
                            { expiresIn: "24h" }
                        );
        
                        return res.status(200).json({token});
                }
            });
        }
    );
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
}

app.get("/admin", authenticateToken, (req, res) => {
    const userId = req.user.id;
    connection.query(
    "SELECT * FROM users WHERE roles = 'admin' AND id = ?", [userId], (err, results) => {
        if (err) {
            return res.status(500).json({ msg: "DB error", error: err });
        }
        else if (results.length === 1){
            return res.status(200).json({msg: "Bienvenue Admin !"});
        }
        else{
            return res.status(404).json({msg: "Tu ne peux pas faire ça"});
        }
    })
});
 
 

app.get("/", (req, res) => { 
    res.send("Hello World") 
}) 

app.listen(port, () => { 
    console.log("Serveur est en ligne !") 
})