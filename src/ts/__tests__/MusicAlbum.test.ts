import MusicAlbum from '../domain/MusicAlbum';

test('music album should content all properties', () => {
  const musicAlbum = new MusicAlbum(
    100,
    'trackName',
    'trackAuthor',
     1111
  );

  expect(musicAlbum).toEqual({
    id: 100,
    name: 'trackName',
    author: 'trackAuthor',
    price: 1111
  });
});
