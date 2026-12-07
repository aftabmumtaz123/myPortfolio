import { Router } from "express";
import rateLimit from "express-rate-limit";
import { asyncHandler } from "../utils/async-handler";
import { requireAdmin } from "../middleware/require-admin";
import { requireDatabase } from "../middleware/require-database";
import { login, logout, me } from "../controllers/auth.controller";
import { adminOverview, createContent, deleteContent, getAdminSettings, listContent, listMessages, updateAdminSettings, updateContent, updateMessage } from "../controllers/admin.controller";
import { imageUpload } from "../middleware/upload";
import { uploadMedia } from "../controllers/media.controller";
import { requireSameOrigin } from "../middleware/require-same-origin";

const router = Router();
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false, message: { success: false, message: "Too many sign-in attempts. Try again in 15 minutes." } });

router.use(requireDatabase);
router.post("/login", loginLimiter, asyncHandler(login));
router.post("/logout", logout);
router.use(requireAdmin);
router.use(requireSameOrigin);
router.get("/me", asyncHandler(me));
router.get("/overview", asyncHandler(adminOverview));
router.get("/settings", asyncHandler(getAdminSettings));
router.put("/settings", asyncHandler(updateAdminSettings));
router.post("/media", imageUpload.single("file"), asyncHandler(uploadMedia));
router.get("/messages", asyncHandler(listMessages));
router.patch("/messages/:id", asyncHandler(updateMessage));
router.get("/content/:collection", asyncHandler(listContent));
router.post("/content/:collection", asyncHandler(createContent));
router.patch("/content/:collection/:id", asyncHandler(updateContent));
router.delete("/content/:collection/:id", asyncHandler(deleteContent));

export default router;
