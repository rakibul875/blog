import { Request, Response } from "express";
import Post, { Ipost } from "../models/post.model.js";

const getAllPost = async (req: Request, res: Response) => {
    try {
        const posts = await Post.find({});

        return res.status(200).json({
            success: true,
            message: 'All blog posts fetched successfully',
            data: posts,
        });

    } catch (error: any) {
        console.log(`Error from getAllPosts api: ${error?.message}`);
        return res.status(500).json({
            error: error?.message || 'Internal Server Error'
        });
    }
};

const createPost = async (req: Request, res: Response) => {
    try {
        const { title, content, author } = req.body;

        if (!title || title.length < 3) {
            return res.status(400).json({
                error: "Title is required and must be at least 3 characters long."
            });
        };

        if (!content || content.length < 10) {
            return res.status(400).json({
                error: "Content is required and must be at least 10 characters long."
            });
        };

        if (!author) {
            return res.status(400).json({
                error: "Author is required."
            });
        };

        const newPost: Ipost = await Post.create({
            title,
            content,
            author,
        });

        return res.status(201).json({
            message: "Blog post created successfully",
            data: newPost,
        });

    } catch (error: any) {
        console.log(`Error from post create api: ${error?.message}`);
        return res.status(500).json({
            error: error?.message || 'Internal Server Error'
        });
    }
};

const getPostById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({
                error: "Blog post not found."
            });
        }

        res.status(200).json({
            message: 'Blog post fetched successfully:',
            data: post,
        });

    } catch (error: any) {
        console.log('Error from getPostById api:', error?.message);
        return res.status(400).json({
            error: "Invalid Post ID format."
        });
    }
};

export { createPost, getPostById, getAllPost };
