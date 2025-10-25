import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, insertCustomOrderSchema, insertContactSubmissionSchema } from "@shared/schema";
import { sendContactNotification, sendCustomOrderNotification } from "./email";
import { createPaypalOrder, capturePaypalOrder, loadPaypalDefault } from "./paypal";

export async function registerRoutes(app: Express): Promise<Server> {
  // PayPal routes (from blueprint integration)
  app.get("/paypal/setup", async (req, res) => {
    await loadPaypalDefault(req, res);
  });

  app.post("/paypal/order", async (req, res) => {
    await createPaypalOrder(req, res);
  });

  app.post("/paypal/order/:orderID/capture", async (req, res) => {
    await capturePaypalOrder(req, res);
  });

  // Orders API
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getOrders();
      res.json(orders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  app.post("/api/orders", async (req, res) => {
    try {
      const validatedData = insertOrderSchema.parse(req.body);
      const order = await storage.createOrder(validatedData);
      res.status(201).json(order);
    } catch (error) {
      console.error("Error creating order:", error);
      res.status(400).json({ error: "Invalid order data" });
    }
  });

  // Custom Orders API
  app.get("/api/custom-orders", async (req, res) => {
    try {
      const customOrders = await storage.getCustomOrders();
      res.json(customOrders);
    } catch (error) {
      console.error("Error fetching custom orders:", error);
      res.status(500).json({ error: "Failed to fetch custom orders" });
    }
  });

  app.get("/api/custom-orders/:id", async (req, res) => {
    try {
      const customOrder = await storage.getCustomOrder(req.params.id);
      if (!customOrder) {
        return res.status(404).json({ error: "Custom order not found" });
      }
      res.json(customOrder);
    } catch (error) {
      console.error("Error fetching custom order:", error);
      res.status(500).json({ error: "Failed to fetch custom order" });
    }
  });

  app.post("/api/custom-orders", async (req, res) => {
    try {
      const validatedData = insertCustomOrderSchema.parse(req.body);
      const customOrder = await storage.createCustomOrder(validatedData);

      // Send email notifications
      await sendCustomOrderNotification(
        validatedData.customerName,
        validatedData.customerEmail,
        validatedData.category,
        validatedData.description,
        validatedData.estimatedPrice
      );

      res.status(201).json(customOrder);
    } catch (error) {
      console.error("Error creating custom order:", error);
      res.status(400).json({ error: "Invalid custom order data" });
    }
  });

  // Contact Submissions API
  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json(submissions);
    } catch (error) {
      console.error("Error fetching contact submissions:", error);
      res.status(500).json({ error: "Failed to fetch contact submissions" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);

      // Send email notification
      await sendContactNotification(
        validatedData.name,
        validatedData.email,
        validatedData.subject,
        validatedData.message
      );

      res.status(201).json(submission);
    } catch (error) {
      console.error("Error creating contact submission:", error);
      res.status(400).json({ error: "Invalid contact data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
