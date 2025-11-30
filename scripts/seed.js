const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('../config/db');
const Movie = require('../models/Movie');

async function seed() {
  await connectDB();
  await Movie.deleteMany({});
  await Movie.insertMany([
    { title: 'The Shawshank Redemption', director: 'Frank Darabont', year: 1994, genre: 'Drama', rating: 9.3, description: 'Two imprisoned men bond over years.' },
    { title: 'The Godfather', director: 'Francis Ford Coppola', year: 1972, genre: 'Crime', rating: 9.2, description: 'Organized crime dynasty transfers control.' },
    { title: 'The Dark Knight', director: 'Christopher Nolan', year: 2008, genre: 'Action', rating: 9.0, description: 'Joker wreaks havoc on Gotham.' }
  ]);
}

seed()
  .then(() => { console.log('Seed completed'); process.exit(0); })
  .catch(err => { console.error(err); process.exit(1); });