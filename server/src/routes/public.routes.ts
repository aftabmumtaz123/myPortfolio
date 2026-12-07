import { Router } from "express";
import rateLimit from "express-rate-limit";
import { asyncHandler } from "../utils/async-handler";
import { requireDatabase } from "../middleware/require-database";
import {
  createContactMessage,
  getPublicSettings,
  getProjectBySlug,
  listCategories,
  listEducation,
  listExperience,
  listProjects,
  listServices,
  listSkills,
  listTestimonials,
} from "../controllers/public.controller";

const router = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many messages submitted. Please try again later." },
});

router.use(requireDatabase);
router.get("/settings", asyncHandler(getPublicSettings));
router.get("/projects", asyncHandler(listProjects));
router.get("/projects/:slug", asyncHandler(getProjectBySlug));
router.get("/categories", asyncHandler(listCategories));
router.get("/skills", asyncHandler(listSkills));
router.get("/experience", asyncHandler(listExperience));
router.get("/education", asyncHandler(listEducation));
router.get("/services", asyncHandler(listServices));
router.get("/testimonials", asyncHandler(listTestimonials));
router.post("/contact", contactLimiter, asyncHandler(createContactMessage));

export default router;
