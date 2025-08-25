import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import GetAllBooks from './components/GetAllBooks';
import AddBook from './components/AddBook';
import EditBook from './components/EditBook';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/getallbooks" element={<GetAllBooks />} />
          <Route path="/addbook" element={<AddBook />} />
          <Route path="/edit/:id" element={<EditBook />} /> {/* Fixed this route */}
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
