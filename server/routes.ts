import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { resourceCache } from "./services/cache";
import {
  insertTemplateSchema,
  insertActivitySchema,
  insertExperimentSchema,
  insertAttemptSchema,
  resourceManifestSchema,
} from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Template routes
  app.get("/api/templates", async (req, res) => {
    try {
      const templates = await storage.getAllTemplates();
      res.json(templates);
    } catch (error) {
      console.error("Error fetching templates:", error);
      res.status(500).json({ error: "Failed to fetch templates" });
    }
  });

  app.get("/api/templates/:id", async (req, res) => {
    try {
      const template = await storage.getTemplate(req.params.id);
      if (!template) {
        return res.status(404).json({ error: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      console.error("Error fetching template:", error);
      res.status(500).json({ error: "Failed to fetch template" });
    }
  });

  app.post("/api/templates", async (req, res) => {
    try {
      const validated = insertTemplateSchema.parse(req.body);
      const id = req.body.id || `template-${Date.now()}`;
      const template = await storage.createTemplate({ ...validated, id });
      res.status(201).json(template);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating template:", error);
      res.status(500).json({ error: "Failed to create template" });
    }
  });

  app.patch("/api/templates/:id", async (req, res) => {
    try {
      const template = await storage.updateTemplate(req.params.id, req.body);
      if (!template) {
        return res.status(404).json({ error: "Template not found" });
      }
      res.json(template);
    } catch (error) {
      console.error("Error updating template:", error);
      res.status(500).json({ error: "Failed to update template" });
    }
  });

  app.delete("/api/templates/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTemplate(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Template not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting template:", error);
      res.status(500).json({ error: "Failed to delete template" });
    }
  });

  // Activity routes
  app.get("/api/activities", async (req, res) => {
    try {
      const activities = await storage.getAllActivities();
      res.json(activities);
    } catch (error) {
      console.error("Error fetching activities:", error);
      res.status(500).json({ error: "Failed to fetch activities" });
    }
  });

  app.get("/api/activities/:id", async (req, res) => {
    try {
      const activity = await storage.getActivity(req.params.id);
      if (!activity) {
        return res.status(404).json({ error: "Activity not found" });
      }
      res.json(activity);
    } catch (error) {
      console.error("Error fetching activity:", error);
      res.status(500).json({ error: "Failed to fetch activity" });
    }
  });

  app.post("/api/activities", async (req, res) => {
    try {
      const validated = insertActivitySchema.parse(req.body);
      const activity = await storage.createActivity(validated);
      res.status(201).json(activity);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating activity:", error);
      res.status(500).json({ error: "Failed to create activity" });
    }
  });

  app.patch("/api/activities/:id", async (req, res) => {
    try {
      const activity = await storage.updateActivity(req.params.id, req.body);
      if (!activity) {
        return res.status(404).json({ error: "Activity not found" });
      }
      res.json(activity);
    } catch (error) {
      console.error("Error updating activity:", error);
      res.status(500).json({ error: "Failed to update activity" });
    }
  });

  app.delete("/api/activities/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteActivity(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Activity not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting activity:", error);
      res.status(500).json({ error: "Failed to delete activity" });
    }
  });

  // Experiment routes
  app.get("/api/experiments", async (req, res) => {
    try {
      const experiments = await storage.getAllExperiments();
      res.json(experiments);
    } catch (error) {
      console.error("Error fetching experiments:", error);
      res.status(500).json({ error: "Failed to fetch experiments" });
    }
  });

  app.get("/api/experiments/:id", async (req, res) => {
    try {
      const experiment = await storage.getExperiment(req.params.id);
      if (!experiment) {
        return res.status(404).json({ error: "Experiment not found" });
      }
      res.json(experiment);
    } catch (error) {
      console.error("Error fetching experiment:", error);
      res.status(500).json({ error: "Failed to fetch experiment" });
    }
  });

  app.post("/api/experiments", async (req, res) => {
    try {
      const validated = insertExperimentSchema.parse(req.body);
      const experiment = await storage.createExperiment(validated);
      res.status(201).json(experiment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating experiment:", error);
      res.status(500).json({ error: "Failed to create experiment" });
    }
  });

  app.patch("/api/experiments/:id", async (req, res) => {
    try {
      const experiment = await storage.updateExperiment(req.params.id, req.body);
      if (!experiment) {
        return res.status(404).json({ error: "Experiment not found" });
      }
      res.json(experiment);
    } catch (error) {
      console.error("Error updating experiment:", error);
      res.status(500).json({ error: "Failed to update experiment" });
    }
  });

  app.delete("/api/experiments/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteExperiment(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Experiment not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting experiment:", error);
      res.status(500).json({ error: "Failed to delete experiment" });
    }
  });

  // Attempt tracking
  app.get("/api/attempts", async (req, res) => {
    try {
      // Get attempts filtered by activityId if provided
      const { activityId } = req.query;
      if (activityId) {
        const attempts = await storage.getAttemptsByActivity(activityId as string);
        return res.json(attempts);
      }
      // Return all attempts
      const attempts = await storage.getAllAttempts();
      res.json(attempts);
    } catch (error) {
      console.error("Error fetching attempts:", error);
      res.status(500).json({ error: "Failed to fetch attempts" });
    }
  });

  app.post("/api/attempts", async (req, res) => {
    try {
      const validated = insertAttemptSchema.parse(req.body);
      const attempt = await storage.createAttempt(validated);
      res.status(201).json(attempt);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error creating attempt:", error);
      res.status(500).json({ error: "Failed to create attempt" });
    }
  });

  app.get("/api/attempts/:activityId", async (req, res) => {
    try {
      const attempts = await storage.getAttemptsByActivity(req.params.activityId);
      res.json(attempts);
    } catch (error) {
      console.error("Error fetching attempts:", error);
      res.status(500).json({ error: "Failed to fetch attempts" });
    }
  });

  // Resource manifest routes
  app.get("/api/manifest", async (req, res) => {
    try {
      const manifest = await storage.getResourceManifest();
      if (!manifest) {
        return res.status(404).json({ error: "Manifest not found" });
      }
      res.json(manifest);
    } catch (error) {
      console.error("Error fetching manifest:", error);
      res.status(500).json({ error: "Failed to fetch manifest" });
    }
  });

  app.post("/api/manifest", async (req, res) => {
    try {
      const validated = resourceManifestSchema.parse(req.body);
      await storage.setResourceManifest(validated);
      
      // Invalidate cache when manifest updates
      resourceCache.invalidate();
      
      res.json(validated);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      console.error("Error updating manifest:", error);
      res.status(500).json({ error: "Failed to update manifest" });
    }
  });

  // Cache management
  app.post("/api/cache/invalidate", async (req, res) => {
    try {
      const { key } = req.body;
      resourceCache.invalidate(key);
      res.json({ success: true, message: key ? `Cache cleared for ${key}` : "All cache cleared" });
    } catch (error) {
      console.error("Error invalidating cache:", error);
      res.status(500).json({ error: "Failed to invalidate cache" });
    }
  });

  // Resource proxy with caching
  app.get("/api/resources/:resourceId", async (req, res) => {
    try {
      const { resourceId } = req.params;
      const { v } = req.query; // version query param
      
      // Check cache first
      const cached = resourceCache.get(resourceId, v as string);
      if (cached) {
        return res.json(cached);
      }

      const manifest = await storage.getResourceManifest();
      if (!manifest) {
        return res.status(404).json({ error: "Resource manifest not found" });
      }

      const resource = manifest.resources.find((r) => r.id === resourceId);
      if (!resource) {
        return res.status(404).json({ error: "Resource not found" });
      }

      // Cache the resource
      resourceCache.set(resourceId, resource, manifest.version);
      
      res.json(resource);
    } catch (error) {
      console.error("Error fetching resource:", error);
      res.status(500).json({ error: "Failed to fetch resource" });
    }
  });

  // Diagnostics endpoint
  app.get("/api/diagnostics", async (req, res) => {
    try {
      const templates = await storage.getAllTemplates();
      
      // Mock diagnostics data for demonstration
      const diagnostics = templates.map((template) => ({
        templateId: template.id,
        templateName: template.name,
        errorRate: Math.random() * 10,
        avgLoadTime: Math.floor(Math.random() * 1000) + 200,
        dropoutRate: Math.random() * 20,
      }));

      res.json(diagnostics);
    } catch (error) {
      console.error("Error fetching diagnostics:", error);
      res.status(500).json({ error: "Failed to fetch diagnostics" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
