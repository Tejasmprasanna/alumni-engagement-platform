const mongoose = require("mongoose");

const GuidanceArticleSchema = new mongoose.Schema(
    {
        authorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        title: { type: String, required: true },
        category: {
            type: String,
            enum: ["careers", "higher-studies", "startups"],
            required: true,
        },
        content: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model("GuidanceArticle", GuidanceArticleSchema);
