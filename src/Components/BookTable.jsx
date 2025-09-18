import React from "react";

const BookTable = ({ books, onEdit, onDelete }) => (
  <div className="w-full">
    {/* Desktop Table */}
    <table className="min-w-full bg-white hidden md:table">
      <thead className="bg-gray-100">
        <tr>
          {["Title", "Author", "Genre", "Year", "Status", "Actions"].map((h) => (
            <th key={h} className="px-4 py-3 text-left text-gray-700 font-semibold">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {books.length ? (
          books.map((b) => (
            <tr key={b._id} className="border-t hover:bg-gray-50">
              <td className="px-4 py-2">{b.title}</td>
              <td className="px-4 py-2">{b.author}</td>
              <td className="px-4 py-2">{b.genre}</td>
              <td className="px-4 py-2">{b.publishedYear}</td>
              <td className="px-4 py-2">{b.status}</td>
              <td className="px-4 py-2 flex gap-2 flex-wrap">
                <button
                  onClick={() => onEdit(b)}
                  className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition flex-1 text-center"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(b._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition flex-1 text-center"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center py-4 text-gray-500">No books found.</td>
          </tr>
        )}
      </tbody>
    </table>

    {/* Mobile Cards */}
    <div className="flex flex-col gap-4 md:hidden mt-2">
      {books.length ? (
        books.map((b) => (
          <div key={b._id} className="bg-white shadow rounded p-4">
            <p><strong>Title:</strong> {b.title}</p>
            <p><strong>Author:</strong> {b.author}</p>
            <p><strong>Genre:</strong> {b.genre}</p>
            <p><strong>Year:</strong> {b.publishedYear}</p>
            <p><strong>Status:</strong> {b.status}</p>
            <div className="flex gap-2 mt-2 flex-wrap">
              <button
                onClick={() => onEdit(b)}
                className="flex-1 px-3 py-2 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition text-center"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(b._id)}
                className="flex-1 px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition text-center"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center py-4 text-gray-500">No books found.</p>
      )}
    </div>
  </div>
);

export default BookTable;
