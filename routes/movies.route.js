import express from 'express';
import { movieCreate, movieDelete, movieIndex, movieUpdate ,findMovie, findByTitle,findByGenre, findByYear, findByDirector, findByAboveRating, findbyMultiFilter} from '../controller/movie.controller.js';

const router=express.Router()

router.get('/', movieIndex);

router.post('/', movieCreate);

router.put('/:id',movieUpdate);

router.delete('/:id', movieDelete);

router.get('/:id', findMovie);
router.get('/title/:title', findByTitle);
router.get('/genre/:genre', findByGenre);
router.get('/year/:year', findByYear);
router.get('/director/:director', findByDirector);
router.get('/findByAboveRating/:rating', findByAboveRating);
router.get('/muliFilter/movies', findbyMultiFilter);


export default router