import { model, Schema } from "mongoose";


//create schema
const schema=new Schema({
    title:String,
    desc:String
})

//create models

const Movies=model("Movie",schema)

export default Movies