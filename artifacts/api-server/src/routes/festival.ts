import { Router } from "express";
import { db } from "@workspace/db";
import { festivalTemplatesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const templates = await db.select().from(festivalTemplatesTable).orderBy(desc(festivalTemplatesTable.createdAt));
    res.json(templates);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { festival, message, emoji, isActive } = req.body;
    const [template] = await db.insert(festivalTemplatesTable).values({ festival, message, emoji, isActive: isActive ?? true }).returning();
    res.status(201).json(template);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { festival, message, emoji, isActive } = req.body;
    const updates: any = {};
    if (festival !== undefined) updates.festival = festival;
    if (message !== undefined) updates.message = message;
    if (emoji !== undefined) updates.emoji = emoji;
    if (isActive !== undefined) updates.isActive = isActive;
    const [template] = await db.update(festivalTemplatesTable).set(updates).where(eq(festivalTemplatesTable.id, id)).returning();
    if (!template) return res.status(404).json({ error: "Not found" });
    res.json(template);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(festivalTemplatesTable).where(eq(festivalTemplatesTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
