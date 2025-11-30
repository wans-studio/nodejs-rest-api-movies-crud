// Validation middleware for movie requests

const validateMovieInput = (req, res, next) => {
  const { title, director, year, genre } = req.body;
  const errors = [];

  // Check required fields
  if (!title || typeof title !== 'string' || title.trim() === '') {
    errors.push('Title is required and must be a non-empty string');
  }

  if (!director || typeof director !== 'string' || director.trim() === '') {
    errors.push('Director is required and must be a non-empty string');
  }

  if (!year) {
    errors.push('Year is required');
  } else if (isNaN(year) || year < 1800 || year > new Date().getFullYear() + 5) {
    errors.push(`Year must be a number between 1800 and ${new Date().getFullYear() + 5}`);
  }

  if (!genre || typeof genre !== 'string' || genre.trim() === '') {
    errors.push('Genre is required and must be a non-empty string');
  }

  // Validate optional rating field
  if (req.body.rating !== undefined) {
    const rating = parseFloat(req.body.rating);
    if (isNaN(rating) || rating < 0 || rating > 10) {
      errors.push('Rating must be a number between 0 and 10');
    }
  }

  // If there are validation errors, return 400
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  // Validation passed, proceed to next middleware
  next();
};

module.exports = {
  validateMovieInput
};