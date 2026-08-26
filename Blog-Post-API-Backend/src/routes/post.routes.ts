import { Router } from "express";
import { createPost, getAllPost, getPostById } from "../controllers/post.controller.js";

const router: Router = Router();


router.route("/").get(getAllPost).post(createPost);

router.route("/:id").get(getPostById);

export default router;
