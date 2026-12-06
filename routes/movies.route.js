import express from 'express';
import { movieCreate, movieDelete, movieIndex, movieUpdate ,findMovie} from '../controller/movie.controller.js';

const router=express.Router()

router.get('/', movieIndex);

router.post('/', movieCreate);

router.put('/:id',movieUpdate);

router.delete('/:id', movieDelete);

router.get('/:id', findMovie);


export default router