import mongoose from "mongoose"

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "category name is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
)

// NOTE: model name "Category" must match ref:"Category" in book.model.js
export default mongoose.model("Category", categorySchema)
