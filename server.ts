import express from "express";
import { createServer as createViteServer } from "vite";
import { Resend } from "resend";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  // Lazy init Resend
  let resendInstance: Resend | null = null;
  const getResend = () => {
    if (!resendInstance) {
      const key = process.env.RESEND_API_KEY;
      if (!key) {
        console.warn("RESEND_API_KEY is not set. Email functionality will be disabled.");
        return null;
      }
      resendInstance = new Resend(key);
    }
    return resendInstance;
  };

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post("/api/send-confirmation", async (req, res) => {
    const { email, fullName, destinationName, date, guests } = req.body;
    
    if (!email || !fullName) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const resend = getResend();
    if (!resend) {
      return res.status(500).json({ error: "Email service not configured. Please set RESEND_API_KEY." });
    }

    try {
      const { data, error } = await resend.emails.send({
        from: "Wanderlust Excursions <onboarding@resend.dev>",
        to: email,
        subject: `Booking Confirmation: ${destinationName}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; color: #0f172a;">
            <h1 style="color: #2563eb; font-weight: 300; border-bottom: 1px solid #f1f5f9; padding-bottom: 20px;">Journey Confirmed.</h1>
            <p style="font-size: 16px; line-height: 1.6;">Dear ${fullName},</p>
            <p style="font-size: 16px; line-height: 1.6;">Thank you for choosing Horizon. We have received your booking request and our specialists are now curating your experience.</p>
            
            <div style="background-color: #f8fafc; padding: 24px; border: 1px solid #f1f5f9; margin: 30px 0;">
              <h3 style="margin-top: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 2px; color: #64748b;">Booking Details</h3>
              <p style="margin-bottom: 8px;"><strong>Destination:</strong> ${destinationName}</p>
              <p style="margin-bottom: 8px;"><strong>Date:</strong> ${date}</p>
              <p style="margin-bottom: 0;"><strong>Travelers:</strong> ${guests}</p>
            </div>
            
            <p style="font-size: 14px; color: #64748b;">A consultant will reach out shortly to finalize your itinerary.</p>
            <p style="font-size: 14px; margin-top: 40px;">&copy; 2024 Horizon Travel Agency</p>
          </div>
        `,
      });

      if (error) {
        return res.status(400).json({ error });
      }

      res.status(200).json({ message: "Email sent", data });
    } catch (err) {
      console.error("Resend error:", err);
      res.status(500).json({ error: "Failed to send email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
