import {
  type User,
  type InsertUser,
  type Template,
  type InsertTemplate,
  type Activity,
  type InsertActivity,
  type Experiment,
  type InsertExperiment,
  type Attempt,
  type InsertAttempt,
  type ResourceManifest,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Templates
  getTemplate(id: string): Promise<Template | undefined>;
  getAllTemplates(): Promise<Template[]>;
  createTemplate(template: InsertTemplate & { id: string }): Promise<Template>;
  updateTemplate(id: string, template: Partial<InsertTemplate>): Promise<Template | undefined>;
  deleteTemplate(id: string): Promise<boolean>;

  // Activities
  getActivity(id: string): Promise<Activity | undefined>;
  getAllActivities(): Promise<Activity[]>;
  createActivity(activity: InsertActivity): Promise<Activity>;
  updateActivity(id: string, activity: Partial<InsertActivity>): Promise<Activity | undefined>;
  deleteActivity(id: string): Promise<boolean>;

  // Experiments
  getExperiment(id: string): Promise<Experiment | undefined>;
  getAllExperiments(): Promise<Experiment[]>;
  createExperiment(experiment: InsertExperiment): Promise<Experiment>;
  updateExperiment(id: string, experiment: Partial<InsertExperiment>): Promise<Experiment | undefined>;
  deleteExperiment(id: string): Promise<boolean>;

  // Attempts
  getAllAttempts(): Promise<Attempt[]>;
  createAttempt(attempt: InsertAttempt): Promise<Attempt>;
  getAttemptsByActivity(activityId: string): Promise<Attempt[]>;

  // Resource Manifest
  getResourceManifest(): Promise<ResourceManifest | undefined>;
  setResourceManifest(manifest: ResourceManifest): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private templates: Map<string, Template>;
  private activities: Map<string, Activity>;
  private experiments: Map<string, Experiment>;
  private attempts: Map<string, Attempt>;
  private resourceManifest: ResourceManifest | undefined;

  constructor() {
    this.users = new Map();
    this.templates = new Map();
    this.activities = new Map();
    this.experiments = new Map();
    this.attempts = new Map();
    this.initializeMockData();
  }

  private initializeMockData() {
    // Create sample templates
    const sampleTemplate: Template = {
      id: "quiz-template-v1",
      name: "Quiz Template",
      version: "2.1.0",
      status: "active",
      bundleUrl: "/templates/sample-quiz.html",
      contractVersion: "1.0.0",
    };
    this.templates.set(sampleTemplate.id, sampleTemplate);

    const flashcardTemplate: Template = {
      id: "flashcard-template-v1",
      name: "Flashcard Template",
      version: "1.5.3",
      status: "active",
      bundleUrl: "/templates/sample-quiz.html",
      contractVersion: "1.0.0",
    };
    this.templates.set(flashcardTemplate.id, flashcardTemplate);

    const storyTemplate: Template = {
      id: "story-template-v1",
      name: "Interactive Story",
      version: "3.0.0",
      status: "beta",
      bundleUrl: "/templates/sample-quiz.html",
      contractVersion: "1.0.0",
    };
    this.templates.set(storyTemplate.id, storyTemplate);

    // Create sample activities
    const activity1: Activity = {
      id: randomUUID(),
      templateId: sampleTemplate.id,
      title: "Interactive Math Challenge",
      thumbnail: "/api/resources/activity-thumb-1.png",
      difficulty: "medium",
      duration: 15,
      data: {
        question: "What is 5 + 3?",
        options: ["6", "7", "8", "9"],
        correctAnswer: 2,
        subject: "math",
      },
    };
    this.activities.set(activity1.id, activity1);

    const activity2: Activity = {
      id: randomUUID(),
      templateId: flashcardTemplate.id,
      title: "Reading Comprehension Adventure",
      thumbnail: "/api/resources/activity-thumb-2.png",
      difficulty: "easy",
      duration: 20,
      data: {
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctAnswer: 2,
        subject: "reading",
      },
    };
    this.activities.set(activity2.id, activity2);

    const activity3: Activity = {
      id: randomUUID(),
      templateId: storyTemplate.id,
      title: "Advanced Science Experiment",
      thumbnail: "/api/resources/activity-thumb-3.png",
      difficulty: "hard",
      duration: 30,
      data: { chapters: [], subject: "science" },
    };
    this.activities.set(activity3.id, activity3);

    const activity4: Activity = {
      id: randomUUID(),
      templateId: sampleTemplate.id,
      title: "Grammar Fundamentals Quiz",
      thumbnail: "/api/resources/activity-thumb-4.png",
      difficulty: "easy",
      duration: 10,
      data: { questions: [], subject: "grammar" },
    };
    this.activities.set(activity4.id, activity4);

    const activity5: Activity = {
      id: randomUUID(),
      templateId: flashcardTemplate.id,
      title: "Vocabulary Builder - Level 1",
      thumbnail: "/api/resources/activity-thumb-5.png",
      difficulty: "easy",
      duration: 12,
      data: { cards: [], subject: "vocabulary" },
    };
    this.activities.set(activity5.id, activity5);

    // Create sample experiments
    const exp1: Experiment = {
      id: randomUUID(),
      name: "Button Color Variation",
      description: "Testing different button colors for improved engagement",
      enabled: 1,
      confidence: 85,
      variants: [
        { name: "Control (Blue)", traffic: 50 },
        { name: "Variant A (Green)", traffic: 50 },
      ],
    };
    this.experiments.set(exp1.id, exp1);

    const exp2: Experiment = {
      id: randomUUID(),
      name: "Hint Timing Optimization",
      description: "Testing different hint delay times to improve completion rates",
      enabled: 0,
      confidence: 42,
      variants: [
        { name: "Control (5s)", traffic: 33 },
        { name: "Variant A (10s)", traffic: 33 },
        { name: "Variant B (15s)", traffic: 34 },
      ],
    };
    this.experiments.set(exp2.id, exp2);

    // Initialize resource manifest
    this.resourceManifest = {
      version: "1.2.3",
      lastUpdated: new Date().toISOString(),
      resources: [
        {
          id: "hero_image",
          type: "image",
          fileId: "1abc123xyz",
          url: "/api/resources/hero.png",
          revision: "v1",
        },
        {
          id: "welcome_audio",
          type: "audio",
          fileId: "2def456uvw",
          url: "/api/resources/welcome.mp3",
          language: "en",
          revision: "v2",
        },
      ],
    };
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Template methods
  async getTemplate(id: string): Promise<Template | undefined> {
    return this.templates.get(id);
  }

  async getAllTemplates(): Promise<Template[]> {
    return Array.from(this.templates.values());
  }

  async createTemplate(template: InsertTemplate & { id: string }): Promise<Template> {
    const newTemplate: Template = {
      ...template,
      contractVersion: template.contractVersion || "1.0.0",
    };
    this.templates.set(newTemplate.id, newTemplate);
    return newTemplate;
  }

  async updateTemplate(id: string, update: Partial<InsertTemplate>): Promise<Template | undefined> {
    const template = this.templates.get(id);
    if (!template) return undefined;
    const updated = { ...template, ...update };
    this.templates.set(id, updated);
    return updated;
  }

  async deleteTemplate(id: string): Promise<boolean> {
    return this.templates.delete(id);
  }

  // Activity methods
  async getActivity(id: string): Promise<Activity | undefined> {
    return this.activities.get(id);
  }

  async getAllActivities(): Promise<Activity[]> {
    return Array.from(this.activities.values());
  }

  async createActivity(activity: InsertActivity): Promise<Activity> {
    const id = randomUUID();
    const newActivity: Activity = {
      ...activity,
      id,
      thumbnail: activity.thumbnail || null,
      data: activity.data || null,
    };
    this.activities.set(id, newActivity);
    return newActivity;
  }

  async updateActivity(id: string, update: Partial<InsertActivity>): Promise<Activity | undefined> {
    const activity = this.activities.get(id);
    if (!activity) return undefined;
    const updated = { ...activity, ...update };
    this.activities.set(id, updated);
    return updated;
  }

  async deleteActivity(id: string): Promise<boolean> {
    return this.activities.delete(id);
  }

  // Experiment methods
  async getExperiment(id: string): Promise<Experiment | undefined> {
    return this.experiments.get(id);
  }

  async getAllExperiments(): Promise<Experiment[]> {
    return Array.from(this.experiments.values());
  }

  async createExperiment(experiment: InsertExperiment): Promise<Experiment> {
    const id = randomUUID();
    const newExperiment: Experiment = {
      ...experiment,
      id,
      enabled: experiment.enabled ?? 0,
      confidence: experiment.confidence ?? null,
    };
    this.experiments.set(id, newExperiment);
    return newExperiment;
  }

  async updateExperiment(id: string, update: Partial<InsertExperiment>): Promise<Experiment | undefined> {
    const experiment = this.experiments.get(id);
    if (!experiment) return undefined;
    const updated = { ...experiment, ...update };
    this.experiments.set(id, updated);
    return updated;
  }

  async deleteExperiment(id: string): Promise<boolean> {
    return this.experiments.delete(id);
  }

  // Attempt methods
  async getAllAttempts(): Promise<Attempt[]> {
    return Array.from(this.attempts.values());
  }

  async createAttempt(attempt: InsertAttempt): Promise<Attempt> {
    const id = randomUUID();
    const newAttempt: Attempt = {
      ...attempt,
      id,
      userId: attempt.userId ?? null,
      score: attempt.score ?? null,
      timeSpent: attempt.timeSpent ?? null,
      eventLog: attempt.eventLog ?? null,
      completedAt: new Date(),
    };
    this.attempts.set(id, newAttempt);
    return newAttempt;
  }

  async getAttemptsByActivity(activityId: string): Promise<Attempt[]> {
    return Array.from(this.attempts.values()).filter(
      (attempt) => attempt.activityId === activityId
    );
  }

  // Resource manifest methods
  async getResourceManifest(): Promise<ResourceManifest | undefined> {
    return this.resourceManifest;
  }

  async setResourceManifest(manifest: ResourceManifest): Promise<void> {
    this.resourceManifest = manifest;
  }
}

export const storage = new MemStorage();
