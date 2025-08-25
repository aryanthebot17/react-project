 import axios from "axios";

 const BOOK_URL ="http://localhost:8383/library/book";


 function BookService(){
    const getBooks= () =>{
        return axios.get(BOOK_URL);
    };

    const addBook =(book) =>{
        return axios.post(BOOK_URL,book);
    };


    const delBook =(id)=>{
        return axios.delete(BOOK_URL+`/books/${id}`);
    }

    const getBookById=(id)=>{
        return axios.get(BOOK_URL+"/byid"+`/${id}`);
    }

    const editBook=(book) =>{
        return axios.put(BOOK_URL,book);
    }

    return Object.freeze({getBooks,addBook,delBook,editBook,getBookById});   

 }

 export default BookService;