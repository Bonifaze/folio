import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { firstName, lastName, email, subject, message } = req.body;
      
      // Here you would typically:
      // 1. Validate the input
      // 2. Send an email using a service like Nodemailer
      // 3. Store the message in a database
      // 4. Send a confirmation email to the sender
      
      // For now, we'll just log the message and return success
      console.log("Contact form submission:", {
        firstName,
        lastName,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
      });
      
      res.json({ 
        success: true, 
        message: "Thank you for your message! I'll get back to you soon." 
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to send message. Please try again." 
      });
    }
  });

  // Resume download endpoint
  app.get("/api/resume", (req, res) => {
    // In a real application, this would serve the actual resume file
    // For now, we'll return information about the resume
    res.json({
      filename: "Boniface_Chikwado_Onoyima_Resume.pdf",
      downloadUrl: "/resume/Boniface_Chikwado_Onoyima_Resume.pdf",
      lastUpdated: "2024-01-15"
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
