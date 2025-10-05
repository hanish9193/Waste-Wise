import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, boolean, pgEnum, jsonb, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const userRoleEnum = pgEnum("user_role", ["citizen", "crew", "admin"]);
export const reportStatusEnum = pgEnum("report_status", ["pending", "assigned", "in_progress", "completed", "verified"]);
export const pileSizeEnum = pgEnum("pile_size", ["small", "medium", "large", "massive"]);
export const taskStatusEnum = pgEnum("task_status", ["assigned", "en_route", "in_progress", "completed"]);

// Session storage for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: varchar("id").primaryKey(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: userRoleEnum("role").notNull().default("citizen"),
  points: integer("points").notNull().default(0),
  reportsCount: integer("reports_count").notNull().default(0),
  tasksCompleted: integer("tasks_completed").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const reports = pgTable("reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  imageUrl: text("image_url").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 7 }).notNull(),
  address: text("address").notNull(),
  gpsAccuracy: integer("gps_accuracy"),
  pileSize: pileSizeEnum("pile_size").notNull(),
  pileSizeValue: integer("pile_size_value").notNull(),
  hazards: jsonb("hazards").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  description: text("description"),
  priority: integer("priority").notNull(),
  status: reportStatusEnum("status").notNull().default("pending"),
  assignedCrewId: varchar("assigned_crew_id").references(() => crews.id),
  isAnonymous: boolean("is_anonymous").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const crews = pgTable("crews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  name: text("name").notNull(),
  currentLatitude: decimal("current_latitude", { precision: 10, scale: 7 }),
  currentLongitude: decimal("current_longitude", { precision: 10, scale: 7 }),
  isActive: boolean("is_active").notNull().default(false),
  truckCapacity: integer("truck_capacity").notNull().default(100),
  currentLoad: integer("current_load").notNull().default(0),
  shiftStartTime: timestamp("shift_start_time"),
  shiftEndTime: timestamp("shift_end_time"),
  tasksCompleted: integer("tasks_completed").notNull().default(0),
  specializations: jsonb("specializations").$type<string[]>().notNull().default(sql`'[]'::jsonb`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  reportId: varchar("report_id").notNull().references(() => reports.id),
  crewId: varchar("crew_id").notNull().references(() => crews.id),
  status: taskStatusEnum("status").notNull().default("assigned"),
  distanceKm: decimal("distance_km", { precision: 6, scale: 2 }),
  estimatedTimeMinutes: integer("estimated_time_minutes"),
  beforePhotoUrl: text("before_photo_url"),
  afterPhotoUrl: text("after_photo_url"),
  completionNotes: text("completion_notes"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  assignedAt: timestamp("assigned_at").notNull().defaultNow(),
});

export const gamification = pgTable("gamification", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  badgeType: text("badge_type").notNull(),
  badgeName: text("badge_name").notNull(),
  badgeDescription: text("badge_description"),
  earnedAt: timestamp("earned_at").notNull().defaultNow(),
});

export const pointsHistory = pgTable("points_history", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  points: integer("points").notNull(),
  reason: text("reason").notNull(),
  referenceId: varchar("reference_id"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert Schemas
export const upsertUserSchema = createInsertSchema(users).pick({
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertReportSchema = createInsertSchema(reports).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  completedAt: true,
  priority: true,
  status: true,
  assignedCrewId: true,
}).extend({
  latitude: z.number(),
  longitude: z.number(),
  pileSizeValue: z.number().min(0).max(100),
  gpsAccuracy: z.number().optional(),
  hazards: z.array(z.enum(['medical', 'chemical', 'blocking', 'fire', 'pests'])),
});

export const insertCrewSchema = createInsertSchema(crews).omit({
  id: true,
  createdAt: true,
  tasksCompleted: true,
  currentLoad: true,
}).extend({
  currentLatitude: z.number().optional(),
  currentLongitude: z.number().optional(),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  assignedAt: true,
  startedAt: true,
  completedAt: true,
});

export const updateTaskSchema = z.object({
  status: z.enum(['assigned', 'en_route', 'in_progress', 'completed']).optional(),
  beforePhotoUrl: z.string().optional(),
  afterPhotoUrl: z.string().optional(),
  completionNotes: z.string().optional(),
});

// Select Types
export type User = typeof users.$inferSelect;
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type Report = typeof reports.$inferSelect;
export type InsertReport = z.infer<typeof insertReportSchema>;
export type Crew = typeof crews.$inferSelect;
export type InsertCrew = z.infer<typeof insertCrewSchema>;
export type Task = typeof tasks.$inferSelect;
export type InsertTask = z.infer<typeof insertTaskSchema>;
export type UpdateTask = z.infer<typeof updateTaskSchema>;
export type Gamification = typeof gamification.$inferSelect;
export type PointsHistory = typeof pointsHistory.$inferSelect;
