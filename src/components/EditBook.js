import React, { useState, useEffect } from 'react';
import BookService from '../service/BookService';
import { Link, useNavigate, useParams } from 'react-router-dom';

function EditBook() {
    const service = BookService();
    const [book, setBook] = useState({});
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        service.getBookById(id)
            .then((response) => {
                setBook(response.data);
            })
            .catch((error) => {
                console.error('Error fetching book data:', error);
            });
    }, [id]);

    const changeData = (obj) => {
        setBook({ ...book, [obj.target.name]: obj.target.value });
    };

    const submitData = (event) => {
        event.preventDefault();
        if (!book.bookId) {
            alert("Invalid book ID");
        } else {
            if (book.bookId) {
                service.editBook(book)
                    .then(() => {
                        navigate('/getallbooks');
                    })
                    .catch((error) => {
                        console.error('Error updating book:', error);
                    });
            }
        }
    };

    return (
        <div className="container">
            <h1>Edit Book</h1>

            <form>
                <label>Enter Book Id</label>
                <input
                    type="text"
                    name="bookId"
                    value={book.bookId}
                    onChange={changeData}
                    className="form-control"
                />

                <label>Enter Book Title</label>
                <input
                    type="text"
                    name="title"
                    value={book.title}
                    onChange={changeData}
                    className="form-control"
                />

                <label>Enter Book Author</label>
                <input
                    type="text"
                    name="author"
                    value={book.author}
                    onChange={changeData}
                    className="form-control"
                />

                <label>Enter Book Price</label>
                <input
                    type="text"
                    name="price"
                    value={book.price}
                    onChange={changeData}
                    className="form-control"
                />

                <button className="ui button medium green" onClick={submitData}>
                    Update
                </button>
            </form>

            <Link to="/getallbooks">
                <button className="btn btn-primary">Cancel</button>
            </Link>
        </div>
    );
}

export default EditBook;
