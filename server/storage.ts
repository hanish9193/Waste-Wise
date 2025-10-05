import { 
  type User, 
  type InsertUser,
  type Report,
  type InsertReport,
  type Crew,
  type InsertCrew,
  type Task,
  type InsertTask,
  type UpdateTask,
  type Gamification,
  type PointsHistory,
} from "@shared/schema";
import { db } from "./db";
import { users, reports, crews, tasks, gamification, pointsHistory } from "@shared/schema";
import { eq, and, desc, sql, or } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByReplitId(replitId: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPoints(userId: string, pointsDelta: number): Promise<void>;
  
  // Report operations
  createReport(report: InsertReport, calculatedPriority: number): Promise<Report>;
  getReport(id: string): Promise<Report | undefined>;
  getAllReports(limit?: number, status?: string): Promise<Report[]>;
  getReportsByUser(userId: string): Promise<Report[]>;
  getReportsByStatus(status: string): Promise<Report[]>;
  updateReportStatus(reportId: string, status: string, crewId?: string): Promise<void>;
  getReportsInArea(lat: number, lng: number, radiusKm: number): Promise<Report[]>;
  
  // Crew operations
  createCrew(crew: InsertCrew): Promise<Crew>;
  getCrew(id: string): Promise<Crew | undefined>;
  getCrewByUserId(userId: string): Promise<Crew | undefined>;
  getAllCrews(): Promise<Crew[]>;
  getActiveCrews(): Promise<Crew[]>;
  updateCrewLocation(crewId: string, lat: number, lng: number): Promise<void>;
  updateCrewStatus(crewId: string, isActive: boolean): Promise<void>;
  
  // Task operations
  createTask(task: InsertTask): Promise<Task>;
  getTask(id: string): Promise<Task | undefined>;
  getTasksByCrewId(crewId: string, status?: string): Promise<Task[]>;
  updateTask(taskId: string, updates: UpdateTask): Promise<void>;
  completeTask(taskId: string, afterPhotoUrl: string, notes?: string): Promise<void>;
  
  // Gamification operations
  addPointsToUser(userId: string, points: number, reason: string, referenceId?: string): Promise<void>;
  awardBadge(userId: string, badgeType: string, badgeName: string, description?: string): Promise<void>;
  getUserBadges(userId: string): Promise<Gamification[]>;
  getLeaderboard(limit?: number): Promise<User[]>;
  
  // Analytics
  getStats(): Promise<{
    totalReports: number;
    avgResponseTime: number;
    completionRate: number;
    activeCrews: number;
  }>;
}

export class DbStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async getUserByReplitId(replitId: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.replitId, replitId)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async updateUserPoints(userId: string, pointsDelta: number): Promise<void> {
    await db.update(users)
      .set({ points: sql`${users.points} + ${pointsDelta}` })
      .where(eq(users.id, userId));
  }

  // Report operations
  async createReport(report: InsertReport, calculatedPriority: number): Promise<Report> {
    const result = await db.insert(reports).values({
      ...report,
      priority: calculatedPriority,
    }).returning();
    
    if (report.userId) {
      await db.update(users)
        .set({ reportsCount: sql`${users.reportsCount} + 1` })
        .where(eq(users.id, report.userId));
    }
    
    return result[0];
  }

  async getReport(id: string): Promise<Report | undefined> {
    const result = await db.select().from(reports).where(eq(reports.id, id)).limit(1);
    return result[0];
  }

  async getAllReports(limit: number = 50, status?: string): Promise<Report[]> {
    let query = db.select().from(reports).orderBy(desc(reports.createdAt)).limit(limit);
    
    if (status) {
      query = query.where(eq(reports.status, status as any));
    }
    
    return query;
  }

  async getReportsByUser(userId: string): Promise<Report[]> {
    return db.select().from(reports)
      .where(eq(reports.userId, userId))
      .orderBy(desc(reports.createdAt));
  }

  async getReportsByStatus(status: string): Promise<Report[]> {
    return db.select().from(reports)
      .where(eq(reports.status, status as any))
      .orderBy(desc(reports.priority));
  }

  async updateReportStatus(reportId: string, status: string, crewId?: string): Promise<void> {
    const updates: any = { 
      status: status as any,
      updatedAt: new Date(),
    };
    
    if (crewId) {
      updates.assignedCrewId = crewId;
    }
    
    if (status === 'completed') {
      updates.completedAt = new Date();
    }
    
    await db.update(reports)
      .set(updates)
      .where(eq(reports.id, reportId));
  }

  async getReportsInArea(lat: number, lng: number, radiusKm: number): Promise<Report[]> {
    return db.select().from(reports)
      .where(
        and(
          eq(reports.status, 'pending'),
          sql`ST_DWithin(
            ST_MakePoint(${reports.longitude}::float, ${reports.latitude}::float)::geography,
            ST_MakePoint(${lng}, ${lat})::geography,
            ${radiusKm * 1000}
          )`
        )
      )
      .orderBy(desc(reports.priority));
  }

  // Crew operations
  async createCrew(crew: InsertCrew): Promise<Crew> {
    const result = await db.insert(crews).values(crew).returning();
    return result[0];
  }

  async getCrew(id: string): Promise<Crew | undefined> {
    const result = await db.select().from(crews).where(eq(crews.id, id)).limit(1);
    return result[0];
  }

  async getCrewByUserId(userId: string): Promise<Crew | undefined> {
    const result = await db.select().from(crews).where(eq(crews.userId, userId)).limit(1);
    return result[0];
  }

  async getAllCrews(): Promise<Crew[]> {
    return db.select().from(crews);
  }

  async getActiveCrews(): Promise<Crew[]> {
    return db.select().from(crews).where(eq(crews.isActive, true));
  }

  async updateCrewLocation(crewId: string, lat: number, lng: number): Promise<void> {
    await db.update(crews)
      .set({
        currentLatitude: lat.toString() as any,
        currentLongitude: lng.toString() as any,
      })
      .where(eq(crews.id, crewId));
  }

  async updateCrewStatus(crewId: string, isActive: boolean): Promise<void> {
    await db.update(crews)
      .set({ isActive })
      .where(eq(crews.id, crewId));
  }

  // Task operations
  async createTask(task: InsertTask): Promise<Task> {
    const result = await db.insert(tasks).values(task).returning();
    return result[0];
  }

  async getTask(id: string): Promise<Task | undefined> {
    const result = await db.select().from(tasks).where(eq(tasks.id, id)).limit(1);
    return result[0];
  }

  async getTasksByCrewId(crewId: string, status?: string): Promise<Task[]> {
    let query = db.select().from(tasks).where(eq(tasks.crewId, crewId));
    
    if (status) {
      query = query.where(and(eq(tasks.crewId, crewId), eq(tasks.status, status as any)));
    }
    
    return query.orderBy(desc(tasks.assignedAt));
  }

  async updateTask(taskId: string, updates: UpdateTask): Promise<void> {
    const updateData: any = { ...updates };
    
    if (updates.status === 'en_route' && !updateData.startedAt) {
      updateData.startedAt = new Date();
    }
    
    await db.update(tasks)
      .set(updateData)
      .where(eq(tasks.id, taskId));
  }

  async completeTask(taskId: string, afterPhotoUrl: string, notes?: string): Promise<void> {
    await db.update(tasks)
      .set({
        status: 'completed',
        afterPhotoUrl,
        completionNotes: notes,
        completedAt: new Date(),
      })
      .where(eq(tasks.id, taskId));
    
    const task = await this.getTask(taskId);
    if (task) {
      await this.updateReportStatus(task.reportId, 'completed');
      
      await db.update(crews)
        .set({ tasksCompleted: sql`${crews.tasksCompleted} + 1` })
        .where(eq(crews.id, task.crewId));
    }
  }

  // Gamification operations
  async addPointsToUser(userId: string, points: number, reason: string, referenceId?: string): Promise<void> {
    await this.updateUserPoints(userId, points);
    
    await db.insert(pointsHistory).values({
      userId,
      points,
      reason,
      referenceId,
    });
  }

  async awardBadge(userId: string, badgeType: string, badgeName: string, description?: string): Promise<void> {
    await db.insert(gamification).values({
      userId,
      badgeType,
      badgeName,
      badgeDescription: description,
    });
  }

  async getUserBadges(userId: string): Promise<Gamification[]> {
    return db.select().from(gamification)
      .where(eq(gamification.userId, userId))
      .orderBy(desc(gamification.earnedAt));
  }

  async getLeaderboard(limit: number = 10): Promise<User[]> {
    return db.select().from(users)
      .orderBy(desc(users.points))
      .limit(limit);
  }

  // Analytics
  async getStats(): Promise<{
    totalReports: number;
    avgResponseTime: number;
    completionRate: number;
    activeCrews: number;
  }> {
    const totalReportsResult = await db.select({ count: sql<number>`count(*)` }).from(reports);
    const totalReports = Number(totalReportsResult[0]?.count || 0);
    
    const completedReportsResult = await db.select({ count: sql<number>`count(*)` })
      .from(reports)
      .where(eq(reports.status, 'completed'));
    const completedReports = Number(completedReportsResult[0]?.count || 0);
    
    const avgTimeResult = await db.select({ 
      avg: sql<number>`AVG(EXTRACT(EPOCH FROM (${reports.completedAt} - ${reports.createdAt})) / 3600)` 
    })
      .from(reports)
      .where(eq(reports.status, 'completed'));
    const avgResponseTime = Number(avgTimeResult[0]?.avg || 0);
    
    const activeCrewsResult = await db.select({ count: sql<number>`count(*)` })
      .from(crews)
      .where(eq(crews.isActive, true));
    const activeCrews = Number(activeCrewsResult[0]?.count || 0);
    
    return {
      totalReports,
      avgResponseTime,
      completionRate: totalReports > 0 ? (completedReports / totalReports) * 100 : 0,
      activeCrews,
    };
  }
}

export const storage = new DbStorage();
