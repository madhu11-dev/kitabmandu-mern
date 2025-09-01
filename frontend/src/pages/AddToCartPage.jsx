import KhaltiCheckout from "khalti-checkout-web";
import { useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import {
  addToCartBookViewApi,
  deleteCartBookApi,
  updateCartBookApi,
} from "../apis/Api";
import khaltiConfig from "../helper/khaltiConfig";

const AddToCartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCartItems = () => {
    addToCartBookViewApi()
      .then((res) => {
        if (res.data.success) {
          setCartItems(res.data.data || []);
        } else {
          setCartItems([]);
        }
      })
      .catch((error) => {
        console.error("Failed to fetch cart items:", error);
        setCartItems([]);
      });
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  const increaseQty = async (id, qty) => {
    await updateCartBookApi({ _id: id, quantity: qty + 1 });
    fetchCartItems();
  };

  const decreaseQty = async (id, qty) => {
    if (qty > 1) {
      await updateCartBookApi({ _id: id, quantity: qty - 1 });
      fetchCartItems();
    }
  };

  const deleteCartItem = async (id) => {
    await deleteCartBookApi({ _id: id });
    fetchCartItems();
  };

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.bookId.sellingPrice,
    0
  );

  const handlePayment = () => {
    const checkout = new KhaltiCheckout(khaltiConfig);

    checkout.show({
      amount: 199 * 100,
      // amount: totalPrice * 100, // Khalti accepts amount in paisa
    });
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Your Cart</h1>

        {cartItems.length > 0 && (
          <div className="text-right space-y-1">
            <p className="text-md text-gray-700">
              Total Quantity: <span className="font-bold">{totalQty}</span>
            </p>
            <p className="text-lg text-purple-800 font-bold">
              Total Price: Rs. {totalPrice}
            </p>
            <button
              onClick={handlePayment}
              className="mt-1 bg-purple-700 text-white px-4 py-1 rounded hover:bg-purple-800 text-sm"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      {cartItems.length > 0 ? (
        <div className="space-y-6">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="flex items-center justify-between w-152 bg-white shadow p-4 rounded-md"
            >
              <div className="flex items-center gap-4">
                <Link to={`/book-details/${item.bookId._id}`}>
                  <img
                    src={`http://localhost:5500/books/${item?.bookId?.bookImage}`}
                    alt={item?.bookId?.bookName}
                    className="w-20 h-28 object-cover rounded-md"
                  />
                </Link>

                <div>
                  <h2 className="text-lg font-semibold text-gray-700">
                    {item?.bookId?.bookName}
                  </h2>
                  <p className="text-sm text-gray-400 line-through">
                    Rs. {item?.bookId?.bookPrice}
                  </p>
                  <p className="text-sm text-purple-800">
                    Rs. {item?.bookId?.sellingPrice}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item._id, item.quantity)}
                  className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item._id, item.quantity)}
                  className="px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => deleteCartItem(item._id)}
                className="text-red-500 hover:text-red-700 text-xl"
              >
                <FaTrashAlt />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">Your cart is empty.</p>
      )}
    </div>
  );
};

export default AddToCartPage;
