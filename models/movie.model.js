import { model, Schema } from "mongoose";
import { title } from "node:process";

//create schema
const schema=new Schema({
    title:String,
    desc:String
})

//create models

const Movies=model("Movie",schema)

export default Movies