import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamation } from '@fortawesome/free-solid-svg-icons';
import type { WantToReadBook, ExcitementLevel } from '../../../data/want-to-read-data';
import './WantToRead.css';

function Excitement({ level }: { level: ExcitementLevel }) {
  return (
    <span className="excitement" aria-label={`Excitement ${level} of 3`} title={`Excitement ${level} of 3`}>
      {Array.from({ length: level }, (_, i) => (
        <FontAwesomeIcon key={i} icon={faExclamation} />
      ))}
    </span>
  );
}

export default function WantToRead({ books }: { books: WantToReadBook[] }) {
  return (
    <section className="want-to-read">
      <h2 className="book-section-heading">Want to Read</h2>
      {books.length > 0 ? (
        <ul className="want-to-read-list">
          {books.map(book => (
            <li key={book.id} className="want-to-read-item">
              <div className="want-to-read-book">
                <span className="want-to-read-title">{book.title}</span>
                {book.author && (
                  <span className="want-to-read-author">{book.author}</span>
                )}
              </div>
              <div className="want-to-read-interest">
                {book.interest.map(({ reader, excitement }) => (
                  <span
                    key={reader}
                    className={`want-to-read-reader recommender-${reader.toLowerCase()}`}
                  >
                    {reader}
                    <Excitement level={excitement} />
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="want-to-read-empty">Nothing on the list yet.</p>
      )}
    </section>
  );
}
