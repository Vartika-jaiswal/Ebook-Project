import { model,Schema } from "mongoose";

const newSchema = new Schema ({
	
},{timestamps: true})

const StorageModel = model("Storage",newSchema);
export default StorageModel