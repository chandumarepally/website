import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq, desc, sql } from "drizzle-orm";

const router = Router();

router.get("/summary", async (req, res) => {
  try {
    const all = await db.select().from(ordersTable);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalOrders = all.length;
    const pendingOrders = all.filter(o => o.status === "pending").length;
    const completedOrders = all.filter(o => o.status === "completed").length;
    const totalRevenue = all.reduce((sum, o) => sum + parseFloat(o.totalAmount), 0);
    const todayOrders = all.filter(o => o.createdAt >= today).length;

    res.json({ totalOrders, pendingOrders, completedOrders, totalRevenue, todayOrders });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const { status } = req.query;
    let orders;
    if (status && typeof status === "string") {
      orders = await db.select().from(ordersTable).where(eq(ordersTable.status, status)).orderBy(desc(ordersTable.createdAt));
    } else {
      orders = await db.select().from(ordersTable).orderBy(desc(ordersTable.createdAt));
    }
    res.json(orders.map(o => ({ ...o, totalAmount: parseFloat(o.totalAmount) })));
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { customerName, phone, items, pickupTime, specialInstructions } = req.body;
    const totalAmount = items.reduce((s: number, i: any) => s + i.price * i.quantity, 0);
    const [order] = await db.insert(ordersTable).values({
      customerName, phone, items, totalAmount: String(totalAmount), pickupTime, specialInstructions, status: "pending",
    }).returning();
    res.status(201).json({ ...order, totalAmount: parseFloat(order.totalAmount) });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [order] = await db.select().from(ordersTable).where(eq(ordersTable.id, id));
    if (!order) return res.status(404).json({ error: "Not found" });
    res.json({ ...order, totalAmount: parseFloat(order.totalAmount) });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    const [order] = await db.update(ordersTable).set({ status }).where(eq(ordersTable.id, id)).returning();
    if (!order) return res.status(404).json({ error: "Not found" });
    res.json({ ...order, totalAmount: parseFloat(order.totalAmount) });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
