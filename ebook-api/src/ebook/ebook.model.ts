import { model,Schema } from "mongoose";

const newSchema = new Schema ({
	title:{
        type:String,
        trim:true,
        required:true,
        lowercase:true
    },
    price:{
        type:Number,
        trim:true,
        required:true
    },
    discount:{
        type:Number,
        default:0
    },
    descriptiom:{
        type:String,
        lowercase:true,
        trim:true
    },
    thumbnail:{
        type:String
    },
    ebook: [{
        type: String
    }]
},{timestamps: true})

const EbookModel = model("Ebook",newSchema);
export default EbookModel