import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },

    bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Recipe" }],
    
    household: { type: mongoose.Schema.Types.ObjectId, ref: "Household", default: null },

    //Warnings to show recipes that don't suit someone
    diet: {
      tags: [{ type: String, enum: ["vegetarian", "vegan", "gluten-free"] }],
      allergies: [{ type: String, enum: ["dairy", "eggs", "gluten", "nuts", "soy", "fish", "shellfish", "sesame"] }],
    },

    //Shown on a dashboard
    stats: {
      mealsCooked: { type: Number, default: 0 },
      itemsUsed: { type: Number, default: 0 },
      itemsSaved: { type: Number, default: 0 }, // used before they expired
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
