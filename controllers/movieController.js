const Movie = require('../models/Movie');

const getAllMovies = async (req, res) => {
  try {
    const { genre, year, minRating } = req.query;
    const filter = {};

    if (genre) filter.genre = genre;
    if (year) filter.year = parseInt(year);
    if (minRating) filter.rating = { $gte: parseFloat(minRating) };

    const movies = await Movie.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: movies.length,
      data: movies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving movies',
      error: error.message
    });
  }
};

const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `Movie with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      data: movie
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving movie',
      error: error.message
    });
  }
};

const createMovie = async (req, res) => {
  try {
    const { title, director, year, genre, rating, description } = req.body;
    const movie = await Movie.create({
      title,
      director,
      year: parseInt(year),
      genre,
      rating: rating ? parseFloat(rating) : 0,
      description: description || ''
    });

    res.status(201).json({
      success: true,
      message: 'Movie created successfully',
      data: movie
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating movie',
      error: error.message
    });
  }
};

const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, director, year, genre, rating, description } = req.body;

    const movie = await Movie.findByIdAndUpdate(
      id,
      {
        title,
        director,
        year: parseInt(year),
        genre,
        rating: rating !== undefined ? parseFloat(rating) : undefined,
        description
      },
      { new: true, runValidators: true }
    );

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `Movie with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Movie updated successfully',
      data: movie
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating movie',
      error: error.message
    });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findByIdAndDelete(id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: `Movie with ID ${id} not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Movie deleted successfully',
      data: movie
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting movie',
      error: error.message
    });
  }
};

module.exports = {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie
};