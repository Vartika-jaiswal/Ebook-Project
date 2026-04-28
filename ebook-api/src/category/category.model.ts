import { model,Schema } from "mongoose";

const newSchema = new Schema ({
	title:{
        type: String,
        required: true,
        trim: true,
        lowercase: true
    }
},{timestamps: true})

const CategoryModel = model("Category",newSchema);
export default CategoryModel