import Movie from '../domain/Movie';

test('movie should content all properties', () => {
  const movie = new Movie(
    1024, 'The Avengers', 2012, 'USA',
    'Avengers assemble!',
    ['фантастика', 'боевик'],
    137, 1900
  );

  expect(movie).toEqual({
    id: 1024,
    name: 'The Avengers',
    year: 2012,
    country: 'USA',
    slogan: 'Avengers assemble!',
    genre: ['фантастика', 'боевик'],
    duration: 137,
    price: 1900
  });

});
