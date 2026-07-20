import React from "react";
import { useCart } from "react-use-cart";
import { Link } from "react-router-dom";
import {
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineShopping,
} from "react-icons/ai";

const Cart = () => {
  const {
    isEmpty,
    items,
    cartTotal,
    updateItemQuantity,
    removeItem,
    emptyCart,
  } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">

      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Your Cart
      </h1>

      {/* Empty */}
      {isEmpty && (
        <div className="flex flex-col items-center py-20">
          <AiOutlineShopping size={120} className="text-gray-400" />
          <h2 className="text-2xl mt-4">Your cart is empty</h2>

          <Link to="/product">
            <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg">
              Continue Shopping
            </button>
          </Link>
        </div>
      )}

      {/* Items */}
      {!isEmpty && (
        <>
          <div className="space-y-6">

            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-white p-5 rounded-xl shadow"
              >

                {/* Info */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image || "https://via.placeholder.com/150"}
                    alt={item.name}
                    className="h-24 w-24 object-contain bg-gray-50 p-2 rounded"
                  />

                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-500">₹{item.price}</p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      updateItemQuantity(
                        item.id,
                        Math.max(1, item.quantity - 1)
                      )
                    }
                    className="bg-gray-200 p-2 rounded"
                  >
                    <AiOutlineMinus />
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      updateItemQuantity(item.id, item.quantity + 1)
                    }
                    className="bg-gray-200 p-2 rounded"
                  >
                    <AiOutlinePlus />
                  </button>
                </div>

                {/* Price */}
                <div className="font-semibold">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500"
                >
                  Remove
                </button>
              </div>
            ))}

          </div>

          {/* Summary */}
          <div className="mt-10 bg-white p-6 rounded-xl shadow-lg">

            <div className="flex justify-between text-xl font-semibold mb-4">
              <span>Total</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>

            <Link
              to="/order"
              className="block text-center bg-blue-600 text-white py-3 rounded-lg"
            >
              Proceed to Checkout
            </Link>

            <div className="text-center mt-4">
              <button
                onClick={emptyCart}
                className="text-red-500 hover:underline"
              >
                Clear Cart
              </button>
            </div>

            <div className="text-center mt-2">
              <Link to="/product" className="text-blue-600">
                Continue Shopping →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;