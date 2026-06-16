import { Router } from "express";
import { db } from "@workspace/db";
import { leadsTable, feedbackTable, loyaltyMembersTable, ordersTable, businessHoursTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin123";
const ADMIN_TOKEN = "restaurant_admin_secure_token";

const router = Router();

router.post("/login", async (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) {
    res.json({ success: true, token: ADMIN_TOKEN });
  } else {
    res.status(401).json({ error: "Invalid password" });
  }
});

router.get("/stats", async (req, res) => {
  try {
    const [leads, feedback, members, orders] = await Promise.all([
      db.select().from(leadsTable),
      db.select().from(feedbackTable),
      db.select().from(loyaltyMembersTable),
      db.select().from(ordersTable),
    ]);

    const pendingOrders = orders.filter(o => o.status === "pending").length;
    const avgRating = feedback.length > 0
      ? feedback.reduce((s, f) => s + f.rating, 0) / feedback.length
      : 0;

    res.json({
      totalLeads: leads.length,
      totalFeedback: feedback.length,
      totalLoyaltyMembers: members.length,
      totalOrders: orders.length,
      pendingOrders,
      averageRating: Math.round(avgRating * 10) / 10,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/hours", async (req, res) => {
  try {
    const [hours] = await db.select().from(businessHoursTable).orderBy(desc(businessHoursTable.id)).limit(1);
    if (!hours) {
      const defaultHours = {
        monday: { open: "11:00", close: "22:00", isOpen: true },
        tuesday: { open: "11:00", close: "22:00", isOpen: true },
        wednesday: { open: "11:00", close: "22:00", isOpen: true },
        thursday: { open: "11:00", close: "22:00", isOpen: true },
        friday: { open: "11:00", close: "23:00", isOpen: true },
        saturday: { open: "11:00", close: "23:00", isOpen: true },
        sunday: { open: "12:00", close: "21:00", isOpen: true },
      };
      const [newHours] = await db.insert(businessHoursTable).values({ hours: defaultHours }).returning();
      return res.json(newHours);
    }
    res.json(hours);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/hours", async (req, res) => {
  try {
    const { hours } = req.body;
    const [existing] = await db.select().from(businessHoursTable).orderBy(desc(businessHoursTable.id)).limit(1);
    let result;
    if (existing) {
      [result] = await db.update(businessHoursTable).set({ hours, updatedAt: new Date() }).returning();
    } else {
      [result] = await db.insert(businessHoursTable).values({ hours }).returning();
    }
    res.json(result);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
