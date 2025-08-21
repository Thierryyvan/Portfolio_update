const dotenv = require('dotenv').config({ path: './.env' });
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 5000;

if (dotenv.error) {
    throw dotenv.error
}
// Middleware pour lire le JSON et autoriser les requêtes CORS
app.use(express.json());
app.use(cors({
    origin: 'https://thierry-yvan.onrender.com/',  // Permet à toutes les origines d'accéder au serveur
}));

// Servir les fichiers statiques depuis le dossier 'public'
app.use(express.static(path.join(__dirname, '..')));

// Route principale pour afficher la page HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html')); // Envoie le fichier HTML
});

app.post("/send_email", async (req, res) => {
    const { nom, email, message } = req.body;

    if (!nom || !email || !message) {
        return res.status(400).json({ error: "Tous les champs sont requis." });
    }

    // Configuration du transporteur Nodemailer
    let transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.EMAIL_PASSWORD,
        },
    });

    // Options de l'email
    let mailOptions = {
        from: `${email}`,
        to: process.env.EMAIL,
        subject: `Nouveau message de ${nom} -- Email: ${email} `,
        text: message,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: "Email envoyé avec succès !" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Erreur lors de l'envoi de l'email." });
    }
});

app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
