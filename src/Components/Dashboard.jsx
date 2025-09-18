import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBooks, addBook, updateBook, deleteBook } from "../Redux/booksSlice";
import BookModal from "./BookModal";
import BookTable from "./BookTable";
import Spinner from "./Spinner";
import Toast from "./Toast";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items: books, loading } = useSelector(state => state.books);

  // Search, filters, pagination
  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const booksPerPage = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [toast, setToast] = useState({ message: "", type: "success", visible: false });

  useEffect(() => { dispatch(fetchBooks()); }, [dispatch]);

  const showToast = (message, type = "success") => setToast({ message, type, visible: true });

  // Filtering
  const filteredBooks = books.filter(
    b =>
      (b.title || "").toLowerCase().includes(search.toLowerCase()) &&
      (filterGenre ? b.genre === filterGenre : true) &&
      (filterStatus ? b.status === filterStatus : true)
  );

  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
  const indexOfLastBook = currentPage * booksPerPage;
  const indexOfFirstBook = indexOfLastBook - booksPerPage;
  const currentBooks = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);

  const handleDelete = (_id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      dispatch(deleteBook(_id)).then(() => showToast("Book deleted successfully!", "error"));
    }
  };

  const handleAdd = (book) => dispatch(addBook(book)).then(() => showToast("Book added successfully!"));
  const handleUpdate = (book) => dispatch(updateBook(book)).then(() => showToast("Book updated successfully!"));

  const openAddModal = () => { setEditingBook(null); setIsModalOpen(true); };
  const openEditModal = (book) => { setEditingBook(book); setIsModalOpen(true); };

  return (
    <div className="min-h-screen bg-gray-100 pt-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md p-4 sm:p-6">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">📚 Book Dashboard</h1>

        {/* Search + Filters + Add */}
        <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4 flex-wrap">
          <input
            type="text"
            placeholder="Search by title or author..."
            className="border px-3 py-2 rounded w-full sm:w-1/3 focus:outline-none focus:ring focus:ring-blue-300"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border px-3 py-2 rounded w-full sm:w-1/6 focus:outline-none focus:ring focus:ring-blue-300"
            value={filterGenre}
            onChange={(e) => setFilterGenre(e.target.value)}
          >
            <option value="">All Genres</option>
            {["Programming", "Design", "Data Science", "DevOps"].map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>

          <select
            className="border px-3 py-2 rounded w-full sm:w-1/6 focus:outline-none focus:ring focus:ring-blue-300"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="">All Status</option>
            {["Available", "Issued"].map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-full sm:w-auto"
          >
            + Add Book
          </button>
        </div>

        {loading ? (
          <Spinner size={20} />
        ) : (
          <>
            <BookTable books={currentBooks} onEdit={openEditModal} onDelete={handleDelete} />

            {/* Pagination */}
            <div className="flex justify-center mt-4 space-x-2 flex-wrap">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded mb-1 ${currentPage === page ? "bg-blue-600 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                >
                  {page}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {isModalOpen && (
        <BookModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initial={editingBook}
          onSubmit={(book) => editingBook ? handleUpdate(book) : handleAdd(book)}
        />
      )}

      {toast.visible && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast({ ...toast, visible: false })}
        />
      )}
    </div>
  );
}
