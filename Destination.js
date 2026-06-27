import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema(
{
    place:{
        type:String,
        required:true
    },

    country:{
        type:String,
        required:true
    },

    continent:{
        type:String,
        required:true
    },

    emoji:{
        type:String,
        default:"🌍"
    },

    vibe:{
        type:String
    },

    priority:{
        type:String,
        enum:["dream","soon","someday"],
        default:"dream"
    },

    visited:{
        type:Boolean,
        default:false
    },

    year:{
        type:String,
        default:""
    }

},
{
    timestamps:true
});

export default mongoose.model("Destination",destinationSchema);