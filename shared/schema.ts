import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table (existing)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Templates table - represents template definitions
export const templates = pgTable("templates", {
  id: varchar("id").primaryKey(),
  name: text("name").notNull(),
  version: text("version").notNull(),
  status: text("status").notNull(), // "active" | "beta" | "deprecated"
  bundleUrl: text("bundle_url").notNull(),
  contractVersion: text("contract_version").notNull().default("1.0.0"),
});

export const insertTemplateSchema = createInsertSchema(templates).omit({
  id: true,
});

export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type Template = typeof templates.$inferSelect;

// Activities table - instances of templates with specific data
export const activities = pgTable("activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  templateId: varchar("template_id").notNull(),
  title: text("title").notNull(),
  thumbnail: text("thumbnail"),
  difficulty: text("difficulty").notNull(), // "easy" | "medium" | "hard"
  duration: integer("duration").notNull(), // in minutes
  data: jsonb("data"), // template-specific activity data
});

export const insertActivitySchema = createInsertSchema(activities).omit({
  id: true,
});

export type InsertActivity = z.infer<typeof insertActivitySchema>;
export type Activity = typeof activities.$inferSelect;

// Resource manifest - from Google Drive
export interface ResourceItem {
  id: string;
  type: "image" | "audio" | "text";
  fileId: string;
  url: string;
  language?: string;
  revision: string;
}

export interface ResourceManifest {
  version: string;
  lastUpdated: string;
  resources: ResourceItem[];
}

export const resourceManifestSchema = z.object({
  version: z.string(),
  lastUpdated: z.string(),
  resources: z.array(z.object({
    id: z.string(),
    type: z.enum(["image", "audio", "text"]),
    fileId: z.string(),
    url: z.string(),
    language: z.string().optional(),
    revision: z.string(),
  })),
});

// Experiments table
export const experiments = pgTable("experiments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  enabled: integer("enabled").notNull().default(0), // 0 or 1 (boolean)
  confidence: integer("confidence"), // 0-100
  variants: jsonb("variants").notNull(), // array of {name: string, traffic: number}
});

export const insertExperimentSchema = createInsertSchema(experiments).omit({
  id: true,
});

export type InsertExperiment = z.infer<typeof insertExperimentSchema>;
export type Experiment = typeof experiments.$inferSelect;

// Attempt tracking - for analytics
export const attempts = pgTable("attempts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  activityId: varchar("activity_id").notNull(),
  userId: varchar("user_id"),
  score: integer("score"),
  timeSpent: integer("time_spent"), // in seconds
  completedAt: timestamp("completed_at").defaultNow(),
  eventLog: jsonb("event_log"), // array of events from template
});

export const insertAttemptSchema = createInsertSchema(attempts).omit({
  id: true,
  completedAt: true,
});

export type InsertAttempt = z.infer<typeof insertAttemptSchema>;
export type Attempt = typeof attempts.$inferSelect;
