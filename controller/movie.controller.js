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