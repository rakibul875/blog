import mongoose, { Schema, Document } from "mongoose";

export interface Ipost extends Document {
    title: string;
    content: string;
    author: string;
    createdAt: Date;
}

const postSchema: Schema<Ipost> = new Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        minlength: [3, 'Title must be at least 3 characters long']
    },
    content: {
        type: String,
        required: [true, 'Content is required'],
        minlength: [10, 'Content must be at least 10 characters long']
    },
    author: {
        type: String,
        required: [true, 'Author is required']
    }
}, {
    timestamps: true
});

const Post = mongoose.model<Ipost>('Post', postSchema);

export default Post;
