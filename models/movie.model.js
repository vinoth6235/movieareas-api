import { model, Schema } from "mongoose";

const schema = new Schema({

    // Movie title
    title: {
        type: String,
        required: [true, "Movie title is required"],
        trim: true,
        minlength: [2, "Minimum 2 characters required"],
        maxlength: [100, "Title cannot exceed 100 characters"]
    },

    // Movie description
    desc: {
        type: String,
        required: [true, "Description is required"],
        trim: true,
        maxlength: [500, "Description cannot exceed 500 characters"]
    },

    // Movie genre
    genre: {
        type: String,
        required: true,
        enum: ["Action", "Comedy", "Drama", "Thriller", "Horror", "Romance", "Sci-Fi"]
    },

    // Release year
    releaseYear: {
        type: Number,
        required: true,
        min: [1900, "Invalid release year"],
        max: [2100, "Invalid release year"]
    },

    // Movie director
    director: {
        type: String,
        required: true,
        trim: true
    },

    // Movie cast
    cast: {
        type: [String],
        required: true
    },

    // Movie duration in minutes
    duration: {
        type: Number,
        required: true,
        min: [1, "Duration must be greater than 0"]
    },

    // Movie rating
    rating: {
        type: Number,
        min: [0, "Rating cannot be negative"],
        max: [10, "Rating cannot exceed 10"],
        default: 0
    },

    // Movie language
    language: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    // Production budget
    budget: {
        type: Number,
        min: [0, "Budget cannot be negative"]
    },

    // Box office collection
    boxOffice: {
        type: Number,
        min: 0,
        default: 0
    },

    // Movie poster
    poster: {
        type: String,
        default: null
    },

    // Movie trailer
    trailer: {
        type: String,
        default: null
    },

    // Movie release date
    releaseDate: {
        type: Date,
        required: true
    },

    // Production information
    production: {
        company: {
            type: String,
            trim: true
        },
        country: {
            type: String,
            trim: true
        }
    },

    // Awards
    awards: {
        type: [String],
        default: []
    },

    // Movie availability
    isActive: {
        type: Boolean,
        default: true
    },

    // Movie status
    status: {
        type: String,
        enum: ["Upcoming", "Released", "Coming Soon", "Cancelled"],
        default: "Upcoming"
    }

}, {
    timestamps: true
});

// Create Model
const Movies = model("Movie", schema);

export default Movies;
