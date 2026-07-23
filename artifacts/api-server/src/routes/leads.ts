import { Router, type IRouter } from "express";
import { CreateLeadBody, CreateLeadResponse } from "@workspace/api-zod";
import { db, leadsTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/leads", async (req, res) => {
  const parsed = CreateLeadBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const [lead] = await db.insert(leadsTable).values(parsed.data).returning();

  if (!lead) {
    res.status(500).json({ error: "Failed to save lead" });
    return;
  }

  const data = CreateLeadResponse.parse({
    ...lead,
    createdAt: lead.createdAt.toISOString(),
  });

  res.status(201).json(data);
});

export default router;
