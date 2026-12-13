import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookOpenReader } from '@fortawesome/free-solid-svg-icons';
import currentlyReading from '../../../data/currently-reading-data';
import type { BookRecommender } from '../../../data/book-data';
import './CurrentlyReading.css';

export default function CurrentlyReading({ readers }: { readers: BookRecommender[] }) {
  return (
    <section className="currently-reading">
      <h2 className="book-section-heading">
        <FontAwesomeIcon icon={faBookOpenReader} /> Actively Reading
      </h2>
      <ul className="currently-reading-list">
        {readers.map(reader => {
          const book = currentlyReading[reader];
          return (
            <li key={reader} className="currently-reading-row">
              <span className={`currently-reading-reader recommender-${reader.toLowerCase()}`}>
                {reader}
              </span>
              {book ? (
                <span className="currently-reading-book">
                  <span className="currently-reading-title">{book.title}</span>
                  {book.author && (
                    <span className="currently-reading-author">{book.author}</span>
                  )}
                </span>
              ) : (
                <span className="currently-reading-none">Between books</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
