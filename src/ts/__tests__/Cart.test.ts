import Cart from '../service/Cart';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';
import Movie from '../domain/Movie';

test('new card correct accept items', () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
  let book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  cart.add(book);
  expect(cart.items[0]).toBe(book);
  expect(cart.items.length).toBe(1);

  let musicAlbum = new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900);
  cart.add(musicAlbum);
  expect(cart.items[1]).toBe(musicAlbum);
  expect(cart.items.length).toBe(2);

  let movie = new Movie(1024, 'The Avengers', 2012, 'США', 'Avengers assemble!', ['фантастика', 'боевик', 'фэнтези', 'приключения'], 137, 1900);
  cart.add(movie);
  expect(cart.items[2]).toBe(movie);
  expect(cart.items.length).toBe(3);

  const items = cart.items;
  items.pop();
  expect(cart.items.length).toBe(3);
  expect(items).not.toBe(cart.items);

});
