import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated, isAdmin, isCrew } from "./replitAuth";
import { insertReportSchema, insertCrewSchema, updateTaskSchema } from "@shared/schema";
import { z } from "zod";

// Priority calculation algorithm
function calculatePriority(
  pileSizeValue: number,
  hazards: string[],
  createdAt: Date
): number {
  let score = 0;
  
  // Pile size (0-40 points)
  score += pileSizeValue * 0.4;
  
  // Hazards (0-40 points)
  const hazardWeights: Record<string, number> = {
    medical: 15,
    chemical: 12,
    fire: 10,
    blocking: 8,
    pests: 5,
  };
  hazards.forEach(h => {
    score += hazardWeights[h] || 0;
  });
  
  // Time decay (0-20 points) - older reports get higher priority
  const hoursOld = (Date.now() - createdAt.getTime()) / (1000 * 60 * 60);
  score += Math.min(hoursOld / 24 * 20, 20);
  
  return Math.min(Math.round(score), 100);
}

// Badge checking logic
async function checkAndAwardBadges(userId: string) {
  const user = await storage.getUser(userId);
  if (!user) return;

  const badges = await storage.getUserBadges(userId);
  const existingBadgeTypes = new Set(badges.map(b => b.badgeType));

  // First Report badge
  if (user.reportsCount >= 1 && !existingBadgeTypes.has('first_report')) {
    await storage.awardBadge(userId, 'first_report', 'First Report', 'Submitted your first waste report');
  }

  // Active Reporter (10 reports)
  if (user.reportsCount >= 10 && !existingBadgeTypes.has('active_reporter')) {
    await storage.awardBadge(userId, 'active_reporter', 'Active Reporter', 'Submitted 10 waste reports');
  }

  // Community Champion (50 reports)
  if (user.reportsCount >= 50 && !existingBadgeTypes.has('champion')) {
    await storage.awardBadge(userId, 'champion', 'Community Champion', 'Submitted 50 waste reports');
  }

  // Cleanup Hero (100 tasks)
  if (user.tasksCompleted >= 100 && !existingBadgeTypes.has('cleanup_hero')) {
    await storage.awardBadge(userId, 'cleanup_hero', 'Cleanup Hero', 'Completed 100 cleanup tasks');
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Report routes
  app.post('/api/reports', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertReportSchema.parse(req.body);
      
      const priority = calculatePriority(
        data.pileSizeValue,
        data.hazards,
        new Date()
      );

      const report = await storage.createReport(
        { ...data, userId: data.isAnonymous ? undefined : userId },
        priority
      );

      // Award points
      if (!data.isAnonymous) {
        let points = 10; // Base points
        if (priority >= 80) points += 20; // Critical report bonus
        else if (priority >= 50) points += 10;
        
        await storage.addPointsToUser(userId, points, 'Report submitted', report.id);
        await checkAndAwardBadges(userId);
      }

      // Auto-assign if critical (priority >= 80)
      if (priority >= 80) {
        const activeCrews = await storage.getActiveCrews();
        if (activeCrews.length > 0) {
          const crew = activeCrews[0]; // Simple assignment, could be optimized
          await storage.updateReportStatus(report.id, 'assigned', crew.id);
          await storage.createTask({
            reportId: report.id,
            crewId: crew.id,
            status: 'assigned',
          });
        }
      }

      res.json(report);
    } catch (error) {
      console.error("Error creating report:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create report" });
    }
  });

  app.get('/api/reports', async (req, res) => {
    try {
      const { limit = 50, status } = req.query;
      const reports = await storage.getAllReports(
        parseInt(limit as string),
        status as string | undefined
      );
      res.json(reports);
    } catch (error) {
      console.error("Error fetching reports:", error);
      res.status(500).json({ message: "Failed to fetch reports" });
    }
  });

  app.get('/api/reports/user/:userId', isAuthenticated, async (req, res) => {
    try {
      const reports = await storage.getReportsByUser(req.params.userId);
      res.json(reports);
    } catch (error) {
      console.error("Error fetching user reports:", error);
      res.status(500).json({ message: "Failed to fetch user reports" });
    }
  });

  app.get('/api/reports/:id', async (req, res) => {
    try {
      const report = await storage.getReport(req.params.id);
      if (!report) {
        return res.status(404).json({ message: "Report not found" });
      }
      res.json(report);
    } catch (error) {
      console.error("Error fetching report:", error);
      res.status(500).json({ message: "Failed to fetch report" });
    }
  });

  // Crew routes
  app.post('/api/crews', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const data = insertCrewSchema.parse(req.body);
      
      const crew = await storage.createCrew({ ...data, userId });
      await storage.updateUserRole(userId, 'crew');
      
      res.json(crew);
    } catch (error) {
      console.error("Error creating crew:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create crew" });
    }
  });

  app.get('/api/crews', async (req, res) => {
    try {
      const crews = await storage.getAllCrews();
      res.json(crews);
    } catch (error) {
      console.error("Error fetching crews:", error);
      res.status(500).json({ message: "Failed to fetch crews" });
    }
  });

  app.get('/api/crews/me', isAuthenticated, isCrew, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const crew = await storage.getCrewByUserId(userId);
      if (!crew) {
        return res.status(404).json({ message: "Crew not found" });
      }
      res.json(crew);
    } catch (error) {
      console.error("Error fetching crew:", error);
      res.status(500).json({ message: "Failed to fetch crew" });
    }
  });

  app.patch('/api/crews/:id/location', isCrew, async (req, res) => {
    try {
      const { latitude, longitude } = req.body;
      await storage.updateCrewLocation(req.params.id, latitude, longitude);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating crew location:", error);
      res.status(500).json({ message: "Failed to update crew location" });
    }
  });

  app.patch('/api/crews/:id/status', isCrew, async (req, res) => {
    try {
      const { isActive } = req.body;
      await storage.updateCrewStatus(req.params.id, isActive);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating crew status:", error);
      res.status(500).json({ message: "Failed to update crew status" });
    }
  });

  // Task routes
  app.post('/api/tasks', isAdmin, async (req, res) => {
    try {
      const { reportId, crewId } = req.body;
      
      const task = await storage.createTask({
        reportId,
        crewId,
        status: 'assigned',
      });
      
      await storage.updateReportStatus(reportId, 'assigned', crewId);
      
      res.json(task);
    } catch (error) {
      console.error("Error creating task:", error);
      res.status(500).json({ message: "Failed to create task" });
    }
  });

  app.get('/api/tasks/crew/:crewId', isCrew, async (req, res) => {
    try {
      const { status } = req.query;
      const tasks = await storage.getTasksByCrewId(
        req.params.crewId,
        status as string | undefined
      );
      res.json(tasks);
    } catch (error) {
      console.error("Error fetching crew tasks:", error);
      res.status(500).json({ message: "Failed to fetch crew tasks" });
    }
  });

  app.patch('/api/tasks/:id', isCrew, async (req, res) => {
    try {
      const updates = updateTaskSchema.parse(req.body);
      await storage.updateTask(req.params.id, updates);
      
      if (updates.status) {
        const task = await storage.getTask(req.params.id);
        if (task) {
          let reportStatus = 'assigned';
          if (updates.status === 'en_route') reportStatus = 'assigned';
          else if (updates.status === 'in_progress') reportStatus = 'in_progress';
          else if (updates.status === 'completed') reportStatus = 'completed';
          
          await storage.updateReportStatus(task.reportId, reportStatus);
        }
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating task:", error);
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Validation error", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update task" });
    }
  });

  app.post('/api/tasks/:id/complete', isCrew, async (req: any, res) => {
    try {
      const { afterPhotoUrl, notes } = req.body;
      const userId = req.user.claims.sub;
      
      await storage.completeTask(req.params.id, afterPhotoUrl, notes);
      
      // Award points to crew
      await storage.addPointsToUser(userId, 50, 'Task completed', req.params.id);
      
      const user = await storage.getUser(userId);
      if (user) {
        await storage.updateUserPoints(userId, 0); // Trigger recalculation
        await checkAndAwardBadges(userId);
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error completing task:", error);
      res.status(500).json({ message: "Failed to complete task" });
    }
  });

  // Gamification routes
  app.get('/api/leaderboard', async (req, res) => {
    try {
      const { limit = 10 } = req.query;
      const leaderboard = await storage.getLeaderboard(parseInt(limit as string));
      res.json(leaderboard);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  app.get('/api/badges/:userId', async (req, res) => {
    try {
      const badges = await storage.getUserBadges(req.params.userId);
      res.json(badges);
    } catch (error) {
      console.error("Error fetching badges:", error);
      res.status(500).json({ message: "Failed to fetch badges" });
    }
  });

  // Admin routes
  app.get('/api/admin/stats', isAdmin, async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  app.patch('/api/admin/users/:id/role', isAdmin, async (req, res) => {
    try {
      const { role } = req.body;
      await storage.updateUserRole(req.params.id, role);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Failed to update user role" });
    }
  });

  app.patch('/api/admin/reports/:id/status', isAdmin, async (req, res) => {
    try {
      const { status, crewId } = req.body;
      await storage.updateReportStatus(req.params.id, status, crewId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error updating report status:", error);
      res.status(500).json({ message: "Failed to update report status" });
    }
  });

  // Public map data API
  app.get('/api/public/map-data', async (req, res) => {
    try {
      const reports = await storage.getAllReports(100, 'pending');
      const publicData = reports.map(r => ({
        id: r.id,
        latitude: parseFloat(r.latitude as string),
        longitude: parseFloat(r.longitude as string),
        priority: r.priority,
        pileSize: r.pileSize,
        createdAt: r.createdAt,
      }));
      res.json(publicData);
    } catch (error) {
      console.error("Error fetching map data:", error);
      res.status(500).json({ message: "Failed to fetch map data" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
