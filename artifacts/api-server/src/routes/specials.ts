import { Router } from "express";
import { db } from "@workspace/db";
import { todaySpecialTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/today", async (req, res) => {
  try {
    const [special] = await db.select().from(todaySpecialTable).orderBy(desc(todaySpecialTable.id)).limit(1);
    if (!special) return res.status(404).json({ error: "No special found" });
    res.json({
      ...special,
      price: parseFloat(special.price),
      originalPrice: special.originalPrice ? parseFloat(special.originalPrice) : null,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/today", async (req, res) => {
  try {
    const { name, description, price, originalPrice, imageUrl, badgeText, isActive } = req.body;
    const [existing] = await db.select().from(todaySpecialTable).orderBy(desc(todaySpecialTable.id)).limit(1);

    let special;
    if (existing) {
      [special] = await db.update(todaySpecialTable).set({
        name, description, price: String(price),
        originalPrice: originalPrice ? String(originalPrice) : null,
        imageUrl, badgeText: badgeText ?? "Today's Special",
        isActive: isActive ?? true,
        updatedAt: new Date(),
      }).returning();
    } else {
      [special] = await db.insert(todaySpecialTable).values({
        name, description, price: String(price),
        originalPrice: originalPrice ? String(originalPrice) : null,
        imageUrl, badgeText: badgeText ?? "Today's Special",
        isActive: isActive ?? true,
      }).returning();
    }
    res.json({
      ...special,
      price: parseFloat(special.price),
      originalPrice: special.originalPrice ? parseFloat(special.originalPrice) : null,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
