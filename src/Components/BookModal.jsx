import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const BookSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  author: Yup.string().required("Author is required"),
  genre: Yup.string(),
  publishedYear: Yup.number()
    .min(1900, "Year too old")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
  status: Yup.string().oneOf(["Available", "Issued"]),
});

const BookModal = ({ isOpen, onClose, onSubmit, initial }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-2xl font-semibold mb-4">{initial?._id ? "Edit Book" : "Add Book"}</h2>
        
        <Formik
          initialValues={{
            title: initial?.title || "",
            author: initial?.author || "",
            genre: initial?.genre || "",
            publishedYear: initial?.publishedYear || "",
            status: initial?.status || "Available",
            _id: initial?._id,
          }}
          validationSchema={BookSchema}
          onSubmit={(values) => {
            onSubmit({
              ...values,
              publishedYear: Number(values.publishedYear) || new Date().getFullYear(),
            });
            onClose();
          }}
        >
          {({ isSubmitting }) => (
            <Form className="flex flex-col gap-3">
              <Field name="title" placeholder="Title" className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="title" component="div" className="text-red-500 text-sm" />

              <Field name="author" placeholder="Author" className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="author" component="div" className="text-red-500 text-sm" />

              <Field name="genre" placeholder="Genre" className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="genre" component="div" className="text-red-500 text-sm" />

              <Field name="publishedYear" type="number" placeholder="Published Year" className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <ErrorMessage name="publishedYear" component="div" className="text-red-500 text-sm" />

              <Field as="select" name="status" className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option>Available</option>
                <option>Issued</option>
              </Field>
              <ErrorMessage name="status" component="div" className="text-red-500 text-sm" />

              <div className="flex flex-col sm:flex-row justify-end gap-2 mt-3">
                <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                  {initial?._id ? "Update" : "Add"}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default BookModal;
