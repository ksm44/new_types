import Book from '../domain/Book';

test('book should content all properties', () => {
  const book = new Book(
    101223,
    'bookName',
    'bookAuthor',
    1111,
    222
  );

  expect(book).toEqual({
    id: 101223,
    name: 'bookName',
    author: 'bookAuthor',
    price: 1111,
    pages: 222,
  });
});
