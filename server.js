import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import path from "path";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/send-mail", async (req, res) => {
    const { from, to, subject, message } = req.body;

    if (!to) {
        return res.status(400).json({ success: false, error: "Missing 'to' email" });
    }

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS, // App password
            },
        });



const resumePath = path.resolve("C:/Users/admin/OneDrive/Desktop/Resume/gnanaprakash_Resume.pdf");

await transporter.sendMail({
  from,
  to,
  subject,
  html: message,
  attachments: [
    {
      filename: "Gnanaprakash_Resume.pdf",
      path: resumePath,
      contentType: "application/pdf"
    }
  ]
});


        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.json({ success: false, error: err.message });
    }
});

app.listen(4000, () => console.log("Server running on port 4000"));
