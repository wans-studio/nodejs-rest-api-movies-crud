const express = require('express');
const router = express.Router();
const {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie
} = require('../controllers/movieController');
const { validateMovieInput } = require('../middleware/validation');

// GET all movies
router.get('/', getAllMovies);

// GET movie by ID
router.get('/:id', getMovieById);

// POST create new movie
router.post('/', validateMovieInput, createMovie);

// PUT update movie
router.put('/:id', validateMovieInput, updateMovie);

// DELETE movie
router.delete('/:id', deleteMovie);

module.exports = router;