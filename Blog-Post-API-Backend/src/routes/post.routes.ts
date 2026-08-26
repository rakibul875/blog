import { Router } from "express";
import { createPost, getAllPost, getPostById } from "../controllers/post.controller.js";

const router: Router = Router();

// New post create and get route
router.route("/").get(getAllPost).post(createPost);

// Single Blog Post Route
router.route("/:id").get(getPostById);

export default router;
