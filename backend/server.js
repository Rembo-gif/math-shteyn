const express = require("express");
const cors = require("cors");
const multer = require("multer");
require("dotenv").config();

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* ===== LOGIN ===== */
app.post("/login", (req, res) => {
    const { name, surname, birth } = req.body;

    if (!name || !surname || !birth) {
        return res.json({ success: false });
    }

    return res.json({ success: true });
});

/* ===== TEST SAVOLLAR ===== */
app.get("/ai-test", (req, res) => {
    const questions = [];

    for (let i = 1; i <= 30; i++) {
        questions.push(`2x + ${i} = ${i * 2}`);
    }

    res.json({ questions });
});

/* ===== AI TEKSHIRUV (MUHIM QISM) ===== */
app.post("/check-image", upload.single("image"), async (req, res) => {
    const index = Number(req.body.index);

    if (!req.file) {
        return res.json({
            correct: false,
            explain: "Rasm kelmadi"
        });
    }

    /* 🔥 HOZIRCHA DUMMY AI (KEYIN OPENAI QO‘SHAMIZ) */
    const correct = Math.random() > 0.4;

    res.json({
        correct,
        explain: correct
            ? `Yechim mantiqan to‘g‘ri (savol ${index + 1})`
            : `Oxirgi bosqichda xato bor (savol ${index + 1})`
    });
});

/* ===== SERVER ===== */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server ishlayapti: " + PORT);
});
