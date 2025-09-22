import { Router } from "express";
import { storeService } from "../services/store.service";

const stores = Router();

stores.get("/search", async (req, res) => {
  const { q } = req.query;

  const stores = await storeService.searchStoresByNameOrAddress(q as string);
  res.json({ data: stores });
});

export default stores;
