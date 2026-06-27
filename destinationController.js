import Destination from "../models/Destination.js";

// Get all destinations
export const getDestinations = async (req,res)=>{

    try{

        const destinations = await Destination.find().sort({createdAt:-1});

        res.json(destinations);

    }catch(error){

        res.status(500).json({message:error.message});

    }

};


// Add destination
export const addDestination = async(req,res)=>{

    try{

        const destination = await Destination.create(req.body);

        res.status(201).json(destination);

    }catch(error){

        res.status(500).json({message:error.message});

    }

};


// Delete destination
export const deleteDestination = async(req,res)=>{

    try{

        await Destination.findByIdAndDelete(req.params.id);

        res.json({message:"Destination deleted"});

    }catch(error){

        res.status(500).json({message:error.message});

    }

};


// Toggle Visited
export const toggleVisited = async(req,res)=>{

    try{

        const destination = await Destination.findById(req.params.id);

        destination.visited = !destination.visited;

        destination.year = destination.visited
            ? new Date().getFullYear().toString()
            : "";

        await destination.save();

        res.json(destination);

    }catch(error){

        res.status(500).json({message:error.message});

    }

};


// Update Destination

export const updateDestination = async(req,res)=>{

    try{

        const updated = await Destination.findByIdAndUpdate(

            req.params.id,
            req.body,
            {new:true}

        );

        res.json(updated);

    }catch(error){

        res.status(500).json({message:error.message});

    }

};