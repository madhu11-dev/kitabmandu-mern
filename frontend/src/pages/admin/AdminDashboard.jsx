import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { createBookApi, deleteBookApi, getAllBooksApi } from "../../apis/Api";

const AdminDashboard = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getAllBooksApi()
      .then((res) => {
        setBooks(res.data.books);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const [bookName, setBookName] = useState("");
  const [bookPrice, setBookPrice] = useState("");
  const [bookCategory, setBookCategory] = useState("");
  const [bookDescription, setBookDescription] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [bookImage, setBookImage] = useState("");
  const [previewImage, setPreviewImage] = useState("");

  const handleImage = (event) => {
    const file = event.target.files[0];
    setBookImage(file);

    setPreviewImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !bookName ||
      !bookPrice ||
      !bookCategory ||
      !bookDescription ||
      !sellingPrice ||
      !bookImage
    ) {
      toast.warning("Please fill in all the fields and choose an image.");
      return;
    }
    const formData = new FormData();

    formData.append("bookName", bookName);
    formData.append("bookPrice", bookPrice);
    formData.append("category", bookCategory);
    formData.append("bookDescription", bookDescription);
    formData.append("sellingPrice", sellingPrice);
    formData.append("bookImage", bookImage);

    try {
      const res = await createBookApi(formData);
      if (res.status === 201) {
        toast.success("Book added successfully");
        setTimeout(() => window.location.reload(), 1000); // refresh after success
      }
    } catch (error) {
      console.error(error);
      if (error.response?.status === 400) {
        toast.warning(error.response.data.message);
      } else if (error.response?.status === 500) {
        toast.error("Server error");
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  const handleDelete = (id) => {
    const confirmDialog = window.confirm(
      "Are you sure want to delete this book ?"
    );
    if (confirmDialog) {
      // calling API
      deleteBookApi(id)
        .then((res) => {
          if (res.status === 201) {
            toast.success(res.data.message);

            //reload
            window.location.reload();
          }
        })
        .catch((error) => {
          if (error.response.status === 500) {
            toast.error(error.response.data.message);
          }
        });
    }
  };

  return (
    <>
      <div className="container mt-3">
        <div className="d-flex justify-content-between">
          <h3>Admin Dashboard</h3>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-danger ms-2"
              data-bs-toggle="modal"
              data-bs-target="#productModal"
              style={{ backgroundColor: "purple" }}
            >
              Add Book
            </button>
          </div>
        </div>

        <div
          className="modal fade"
          id="productModal"
          tabIndex="-1"
          aria-labelledby="productModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id="productModalLabel">
                  Add a new Book
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <form>
                  <label>Book Name</label>
                  <input
                    onChange={(e) => setBookName(e.target.value)}
                    type="text"
                    className="form-control"
                    placeholder="Enter Book name"
                  />
                  <label className="mt-2">Book Price</label>
                  <input
                    onChange={(e) => setBookPrice(e.target.value)}
                    type="number"
                    className="form-control"
                    placeholder="Enter Book Price"
                  />
                  <label className="mt-2">Book Selling Price</label>
                  <input
                    onChange={(e) => setSellingPrice(e.target.value)}
                    type="number"
                    className="form-control"
                    placeholder="Enter Book selling Price"
                  />
                  <label className="mt-2">Choose the category</label>
                  <select
                    onChange={(e) => setBookCategory(e.target.value)}
                    className="form-control"
                  >
                    <option value="IOE">IOE</option>
                    <option value="IOM">IOM</option>
                    <option value="Nursing">Nursing</option>
                    <option value="MBBS">MBBS</option>
                    <option value="HA">HA</option>
                    <option value="Loksewa">Loksewa</option>
                    <option value="Fiction">Fiction</option>
                    <option value="Novel">Novel</option>
                    <option value="Thriller">Thriller</option>
                  </select>
                  <label className="mt-2">Enter Description</label>
                  <textarea
                    onChange={(e) => setBookDescription(e.target.value)}
                    className="form-control"
                  ></textarea>
                  <label className="mt-2">Choose Image</label>
                  <input
                    onChange={handleImage}
                    type="file"
                    className="form-control"
                  />
                  {previewImage && (
                    <img
                      src={previewImage}
                      alt="preview image"
                      className="img-fluid rounded mt-2"
                    />
                  )}
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
                <button
                  onClick={handleSubmit}
                  type="button"
                  className="btn btn-primary"
                >
                  Save Book
                </button>
              </div>
            </div>
          </div>
        </div>

        <table className="table mt-4">
          <thead className="table-light">
            {""}
            <tr>
              <th scope="col">Book Image</th>
              <th scope="col">Book Name</th>
              <th scope="col">Book Price</th>
              <th scope="col">Selling Price</th>
              <th scope="col">Category</th>
              <th scope="col">Descriptions</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td>
                  <img
                    width={"40px"}
                    height={"40px"}
                    src={`http://localhost:5500/books/${book.bookImage}`}
                    alt="/"
                  />
                </td>
                <td>{book.bookName}</td>
                <td>{book.bookPrice}</td>
                <td>{book.sellingPrice}</td>
                <td>{book.category}</td>
                <td>{book.bookDescription}</td>
                <td>
                  <Link
                    to={`/admin/update/${book._id}`}
                    className="btn btn-primary"
                    style={{ backgroundColor: "purple" }}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="btn btn-danger ms-2"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AdminDashboard;
