import mongoose from "mongoose";

const apartamentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
          },
          adrress: {
            type: String,
            required: true,
            trim: true,
          },
          rooms: {
            type: String,
            required: true,
            trim: true,
          },
          area: {
            type: String,
            required: true,
          },
          price: {
            type: Number,
            required: true,
            min: 0,
          },
          images: {
            type: Array,
          },
    },
    {timesramps: true},
);

export default mongoose.model("Apartament" , apartamentSchema);