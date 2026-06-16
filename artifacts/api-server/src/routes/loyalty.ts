import { Router } from "express";
import { db } from "@workspace/db";
import { loyaltyMembersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const members = await db.select().from(loyaltyMembersTable).orderBy(desc(loyaltyMembersTable.createdAt));
    res.json(members);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, phone, email, birthday } = req.body;
    const [member] = await db.insert(loyaltyMembersTable).values({ name, phone, email, birthday }).returning();
    res.status(201).json(member);
  } catch (err) {
    req.log.error(err);
    res.status(409).json({ error: "Phone number already registered" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { points, totalVisits } = req.body;
    const updates: any = {};
    if (points !== undefined) updates.points = points;
    if (totalVisits !== undefined) updates.totalVisits = totalVisits;
    const [member] = await db.update(loyaltyMembersTable).set(updates).where(eq(loyaltyMembersTable.id, id)).returning();
    if (!member) return res.status(404).json({ error: "Not found" });
    res.json(member);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/lookup/:phone", async (req, res) => {
  try {
    const phone = req.params.phone;
    const [member] = await db.select().from(loyaltyMembersTable).where(eq(loyaltyMembersTable.phone, phone));
    if (!member) return res.status(404).json({ error: "Not found" });
    res.json(member);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
