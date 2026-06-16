import { Router } from "express";
import { db } from "@workspace/db";
import { menuItemsTable } from "@workspace/db";
import { eq, ilike, and } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { category, search, vegetarian } = req.query;
    let conditions: any[] = [];

    if (category && typeof category === "string") {
      conditions.push(eq(menuItemsTable.category, category));
    }
    if (vegetarian === "true") {
      conditions.push(eq(menuItemsTable.isVegetarian, true));
    }
    if (search && typeof search === "string") {
      conditions.push(ilike(menuItemsTable.name, `%${search}%`));
    }

    const items = conditions.length > 0
      ? await db.select().from(menuItemsTable).where(and(...conditions)).orderBy(menuItemsTable.sortOrder)
      : await db.select().from(menuItemsTable).orderBy(menuItemsTable.sortOrder);

    res.json(items.map(item => ({
      ...item,
      price: parseFloat(item.price),
    })));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const items = await db.select({ category: menuItemsTable.category }).from(menuItemsTable).groupBy(menuItemsTable.category);
    res.json(items.map(i => i.category));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [item] = await db.select().from(menuItemsTable).where(eq(menuItemsTable.id, id));
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json({ ...item, price: parseFloat(item.price) });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, isVegetarian, isPopular, sortOrder } = req.body;
    const [item] = await db.insert(menuItemsTable).values({
      name, description, price: String(price), category, imageUrl, isVegetarian: isVegetarian ?? false, isPopular: isPopular ?? false, sortOrder: sortOrder ?? 0,
    }).returning();
    res.status(201).json({ ...item, price: parseFloat(item.price) });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updates: any = {};
    const fields = ["name", "description", "category", "imageUrl", "isVegetarian", "isAvailable", "isPopular", "sortOrder"];
    fields.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });
    if (req.body.price !== undefined) updates.price = String(req.body.price);

    const [item] = await db.update(menuItemsTable).set(updates).where(eq(menuItemsTable.id, id)).returning();
    if (!item) return res.status(404).json({ error: "Not found" });
    res.json({ ...item, price: parseFloat(item.price) });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(menuItemsTable).where(eq(menuItemsTable.id, id));
    res.json({ success: true });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
