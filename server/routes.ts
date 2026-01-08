import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLeadSchema } from "@shared/schema";
import { ZodError } from "zod";
import { fromZodError } from "zod-validation-error";

// ============================================================
// WEBHOOK CONFIGURATION
// Replace these placeholder URLs with your actual webhook endpoints
// ============================================================

// Notion Database Integration
// To connect to Notion:
// 1. Create a Notion integration at https://www.notion.so/my-integrations
// 2. Create a database with columns: Name, Phone, Email, Address, Service Type, Message, Created At
// 3. Share the database with your integration
// 4. Use the Notion API to create pages in your database
const NOTION_WEBHOOK_URL = process.env.NOTION_WEBHOOK_URL || "";

// n8n Webhook Integration
// To connect to n8n:
// 1. Create a new workflow in n8n
// 2. Add a Webhook trigger node
// 3. Copy the webhook URL and paste it here
// 4. The webhook will receive lead data on form submission
const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL || "";

async function sendToWebhook(url: string, data: object): Promise<void> {
  if (!url) return;
  
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      console.error(`Webhook failed with status ${response.status}: ${url}`);
    } else {
      console.log(`Webhook sent successfully: ${url}`);
    }
  } catch (error) {
    console.error(`Webhook error for ${url}:`, error);
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Create a new lead (quote request)
  app.post("/api/leads", async (req, res) => {
    try {
      const validatedData = insertLeadSchema.parse(req.body);
      const lead = await storage.createLead(validatedData);
      
      // Prepare webhook payload
      const webhookPayload = {
        id: lead.id,
        fullName: lead.fullName,
        phone: lead.phone,
        email: lead.email,
        address: lead.address,
        serviceType: lead.serviceType,
        message: lead.message,
        createdAt: lead.createdAt?.toISOString(),
        source: "ClearFlow Plumbing Website",
      };
      
      // Send to webhooks asynchronously (don't block response)
      Promise.all([
        sendToWebhook(NOTION_WEBHOOK_URL, webhookPayload),
        sendToWebhook(N8N_WEBHOOK_URL, webhookPayload),
      ]).catch(console.error);
      
      res.status(201).json({
        success: true,
        message: "Quote request submitted successfully",
        lead: {
          id: lead.id,
          fullName: lead.fullName,
          serviceType: lead.serviceType,
        },
      });
    } catch (error) {
      if (error instanceof ZodError) {
        const validationError = fromZodError(error);
        res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: validationError.details,
        });
      } else {
        console.error("Error creating lead:", error);
        res.status(500).json({
          success: false,
          message: "An error occurred while processing your request",
        });
      }
    }
  });

  // Get all leads (for admin purposes)
  app.get("/api/leads", async (_req, res) => {
    try {
      const leads = await storage.getLeads();
      res.json({ success: true, leads });
    } catch (error) {
      console.error("Error fetching leads:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while fetching leads",
      });
    }
  });

  // Get a single lead by ID
  app.get("/api/leads/:id", async (req, res) => {
    try {
      const lead = await storage.getLead(req.params.id);
      if (!lead) {
        res.status(404).json({
          success: false,
          message: "Lead not found",
        });
        return;
      }
      res.json({ success: true, lead });
    } catch (error) {
      console.error("Error fetching lead:", error);
      res.status(500).json({
        success: false,
        message: "An error occurred while fetching the lead",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      success: true,
      status: "healthy",
      timestamp: new Date().toISOString(),
    });
  });

  return httpServer;
}
