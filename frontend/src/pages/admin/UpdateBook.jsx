import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { getSingleBookApi, updateBookApi } from "../../apis/Api";

const UpdateBook = () => {
  const { id } = useParams();

  useEffect(() => {
    getSingleBookApi(id)
      .then((res) => {
        console.log(res.data);

        setBookName(res.data.book.bookName);
        setBookPrice(res.data.book.bookPrice);
        setSellingPrice(res.data.book.sellingPrice);
        setBookCategory(res.data.book.category);
        setBookDescription(res.data.book.bookDescription);
        setOldImage(res.data.book.bookImage);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  //Make a useState
  const [bookName, setBookName] = useState("");
  const [bookPrice, setBookPrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [category, setBookCategory] = useState("");
  const [bookDescription, setBookDescription] = useState("");

  // State for image
  const [bookNewImage, setBookNewImage] = useState(null);
  const [previewNewImage, setPreviewNewImage] = useState(null);
  const [oldImage, setOldImage] = useState("");

  // image upload handler
  const handleImage = (event) => {
    const file = event.target.files[0];
    setBookNewImage(file); // for backend
    setPreviewNewImage(URL.createObjectURL(file));
  };

  //update
  const handleupdate = (e) => {
    e.preventDefault();

    //make a form data
    const formData = new FormData();
    formData.append("bookName", bookName);
    formData.append("bookPrice", bookPrice);
    formData.append("sellingPrice", sellingPrice);
    formData.append("category", category);
    formData.append("bookDescription", bookDescription);

    if (previewNewImage) {
      formData.append("bookImage", bookNewImage);
    }

    //Api call
    updateBookApi(id, formData)
      .then((res) => {
        if (res.status === 201) {
          toast.success(res.data.message);
        }
      })
      .catch((error) => {
        if (error.response) {
          if (error.response.status === 500) {
            toast.error(error.response.data.message);
          } else if (error.response.status === 400) {
            toast.error(error.response.data.message);
          } else {
            toast.error("Something went wrong!");
          }
        } else {
          console.error("Unexpected error:", error);
          toast.error("Network error or server not responding");
        }
      });
  };
  return (
    <>
      <div className="container mt-3 mb-5">
        <h2>
          Update Book For <span className=" text-fuchsia-900">{bookName}</span>
        </h2>
        <div className="d-flex gap-3">
          <form action="">
            <label htmlFor="">Book Name</label>
            <input
              value={bookName}
              onChange={(e) => setBookName(e.target.value)}
              className="form-control"
              type="text"
              placeholder="Enter your book name"
            />

            <label className="mt-2" htmlFor="">
              Book Price
            </label>
            <input
              value={bookPrice}
              onChange={(e) => setBookPrice(e.target.value)}
              className="form-control"
              type="number"
              placeholder="Enter your book price"
            />

            <label className="mt-2" htmlFor="">
              Selling Price
            </label>
            <input
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              className="form-control"
              type="number"
              placeholder="Enter selling price"
            />

            <label className="mt-2">Choose category</label>
            <select
              value={category}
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

            <label className="mt-2">Enter description</label>
            <textarea
              value={bookDescription}
              onChange={(e) => setBookDescription(e.target.value)}
              className="form-control"
            ></textarea>

            <label className="mt-2">Choose Book Image</label>
            <input
              onChange={handleImage}
              type="file"
              className="form-control"
            />

            <button
              onClick={handleupdate}
              className="w-full mt-2 bg-purple-700 text-white py-3 rounded-b-md hover:bg-purple-800 transition"
            >
              Update Book
            </button>
          </form>

          <div className="image section">
            <h6>Previewing old image</h6>
            <img
              height={"150px"}
              width={"300px"}
              className="image-fluid rounded-4 object-fit-cover"
              src={`http://localhost:5500/books/${oldImage}`}
              alt=""
            />

            {previewNewImage && (
              <>
                <h6 className="mt-3"> New image</h6>
                <img
                  height={"150px"}
                  width={"300px"}
                  className="image-fluid rounded-4 object-fit-cover"
                  src={previewNewImage}
                  alt=""
                />
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateBook;
