
import { useMemo, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpen } from '@fortawesome/free-solid-svg-icons';
import Page from '../Page';
import books from '../../data/book-data';
import BookCard from './BookCard/BookCard';
import wantToRead from '../../data/want-to-read-data';
import WantToRead from './WantToRead/WantToRead';
import CurrentlyReading from './CurrentlyReading/CurrentlyReading';
import type { BookRecommender } from '../../data/book-data';
import './BookCorner.css';

type FilterOption = 'All' | BookRecommender;

export default function BookCorner() {
  const [filter, setFilter] = useState<FilterOption>('All');

  const filterOptions: FilterOption[] = ['All', 'Nic', 'Leslie'];

  // Same classes as the card badges, so each filter lights up in its recommender's color
  const recommenderClasses = (option: FilterOption) =>
    option === 'All'
      ? 'recommender-nic recommender-leslie'
      : `recommender-${option.toLowerCase()}`;

  const filteredBooks = useMemo(() => {
    if (filter === 'All') return books;
    return books.filter(book => book.recommender.includes(filter));
  }, [filter]);

  const filteredWantToRead = useMemo(() => {
    if (filter === 'All') return wantToRead;
    return wantToRead.filter(book => book.interest.some(i => i.reader === filter));
  }, [filter]);

  return (
    <Page>
      <div className="book-corner-header">
        <h1>Book Corner</h1>
        <p>Books we've read, enjoyed, and wanted to tell someone about.</p>
      </div>

      <div className="book-filters">
        {filterOptions.map(option => (
          <button
            key={option}
            className={`filter-btn ${recommenderClasses(option)}${filter === option ? ' active' : ''}`}
            onClick={() => setFilter(option)}
          >
            {option === 'All' ? 'All Books' : option}
          </button>
        ))}
      </div>

      <CurrentlyReading readers={filter === 'All' ? ['Nic', 'Leslie'] : [filter]} />

      <h2 className="book-section-heading">Read (past tense)</h2>

      <div className="book-results-info">
        Showing {filteredBooks.length} of {books.length} books
      </div>

      <div className="books-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <div className="no-books">
            <FontAwesomeIcon icon={faBookOpen} />
            <h3>No books here yet</h3>
            <p>Check back soon!</p>
          </div>
        )}
      </div>

      <WantToRead books={filteredWantToRead} />
    </Page>
  );
}

