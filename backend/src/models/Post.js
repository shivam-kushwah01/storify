import mongoose from 'mongoose'

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  coverImage: { type: String },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: [{ type: String }],
  published: { type: Boolean, default: true }
}, { timestamps: true })

postSchema.index({ title: 'text', content: 'text', tags: 1 })

const Post = mongoose.model('Post', postSchema)
export default Post
