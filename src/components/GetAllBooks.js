import { useEffect, useState } from 'react';
import BookService from '../service/BookService';
import { Link, useNavigate } from "react-router-dom";

function GetAllBooks() {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();
    const service = BookService();

    useEffect(() => {
        getBooks();
    }, []);

    const getBooks = () => {
        service.getBooks()
            .then((response) => {
                setBooks(response.data);
            })
            .catch((error) => {
                console.error('Error fetching books:', error);
            });
    };

    const deleteBook = (event, id) => {
        event.preventDefault();
        service.delBook(id)
            .then(() => {
                getBooks(); // Refresh the book list after deletion
            })
            .catch((error) => {
                console.error('Error deleting book:', error);
            });
    }

    return (
        <div className="container">
            <h1>Books Information</h1>
            <Link to="/addbook">
                <button className="btn btn-primary">Add book</button>
            </Link>

            <table className="table table-striped">
                <thead>
                    <tr align="left">
                        <th>BOOK ID</th>
                        <th>TITLE</th>
                        <th>AUTHOR</th>
                        <th>PUBLICATIONS</th>
                        <th>PRICE</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((b) => (
                        <tr key={b.bookId}>
                            <td>{b.bookId}</td>
                            <td>{b.title}</td>
                            <td>{b.author}</td>
                            <td>{b.publisher}</td>
                            <td>{b.price}</td>
                            <td>
                                <Link to={`/edit/${b.bookId}`}>
                                    <button className="btn btn-warning">Update</button>
                                </Link>
                            </td>
                            <td>
                                <button
                                    className="btn btn-danger"
                                    onClick={(e) => deleteBook(e, b.bookId)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GetAllBooks;
