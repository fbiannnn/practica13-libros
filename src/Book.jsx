const Book = (props) => {
  const { img, title, author, id, getBook, numero } = props;
  
  return (
    <article className='book'>
      <span className='number'>#{numero + 1}</span>
      <img src={img} alt={title} />
      <h2>{title}</h2>
      <button onClick={() => getBook(id)}>Hallar</button>
      <h4>{author}</h4>
    </article>
  );
};

export default Book;