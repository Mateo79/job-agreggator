const express = require("express") 
const mysql = require("mysql2") 
const port = process.env.PORT || 5000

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

        connection.query( //Et essayer d'ajouter le nouvelle utilisateur 
            "INSERT INTO users (surname, name, email, password, roles) VALUES (?, ?, ?, ?, 'user')", 
            [surname, name, email, password], (err, result) => { 
                if (err) return res.status(500).json({msg: "Insert error", err});

                console.log("Yep c'est bon !") 
                return res.status(201).json({ msg: "User created" }) 
        }); 
    }); 
}); 

app.get("/", (req, res) => { 
    res.send("Hello World") 
}) 

app.listen(port, () => { 
    console.log("Serveur est en ligne !") 
})