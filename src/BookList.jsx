import Book from './Book';
import { books } from './books';

function BookList() {
  const getBook = (id) => {
    const libro = books.find((book) => book.id === id);
    console.log(libro);
  };

  return (
    <>
      <h1>Libros preferidos de ciencia ficción</h1>
      <section className='booklist'>
        {books.map((book, index) => {
          return <Book {...book} key={book.id} getBook={getBook} numero={index} />;
        })}
      </section>
    </>
  );
}

export default BookList;