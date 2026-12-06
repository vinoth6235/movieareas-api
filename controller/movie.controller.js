import Movies from "../models/movie.model.js";

export  const movieIndex= async(req, res) => {
    try{
        const movies=await Movies.find()
        res.json(movies)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }

}

export const findByTitle= async(req,res)=>{
    try{
        const title=await Movies.find({title:req.params.title})
        res.json(title)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const findByGenre= async(req,res)=>{
    try{
        const genre=await Movies.find({genre:req.params.genre})
        res.json(genre)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const findByYear= async(req,res)=>{
    try{
        const year = Number(req.params.year);
        const movie=await Movies.find({releaseYear:year})
        res.json(movie)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const findByDirector= async(req,res)=>{
    try{
        const director=await Movies.find({director:req.params.director})
        res.json(director)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const findByAboveRating= async(req,res)=>{
    try{
        const rating = Number(req.params.rating);
        const ratingMovie=await Movies.find({rating:{$gte:rating}})
        res.json(ratingMovie)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const findbyMultiFilter= async(req,res)=>{
    try{
        const rating=Number(req.body.rating)
        const fromYear= Number(req.body.fromYear)
        const ToYear= Number(req.body.ToYear)
        const movieFilter=await Movies.find({
            rating:rating,
            releaseYear:{
                $gt:fromYear,
                $lt:ToYear
            },
        })
        res.json(movieFilter)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export  const movieCreate= async(req, res) => {

// validate data
   const newMovie= new Movies({
    title:req.body.title,
    desc:req.body.desc
   })

   try{
      const movie= await newMovie.save()
       return res.status(201).json(movie)
   }
   catch(error){
    return res.status(400).json({message:error.message})
   }
}


export  const movieUpdate= async(req, res) => {  
    try{
        const updatedMovie =await Movies.findOneAndUpdate(
            { _id:req.params.id},
            {
                title:req.body.title,
                desc:req.body.desc
            },
            {
                new:true
            }
            
        );
        res.status(200).json(updatedMovie)
    }
    catch(error){
         res.status(400).json({message:error.message})
    }
}



export  const movieDelete= async(req, res) => {
   const movieId=req.params.id;

   try{
    await Movies.deleteOne({_id:movieId})
    res.status(200).json({message:'movie Deleted'})
   }
   catch(error){
    res.status(500).json({message:error.message})
   }
}

export const findMovie=async (req,res)=>{
    const movieId=req.params.id;
    try{
        const movie= await Movies.findById({_id:movieId})
        res.status(200).json(movie)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}