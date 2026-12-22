import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "cod",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      alert("Please fill all fields.");
      return;
    }

    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">

      <h1 className="mb-8 text-4xl font-black">
        Checkout
      </h1>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">

        {/* Form */}
        <form
          onSubmit={handlePlaceOrder}
          className="space-y-6 rounded-3xl border bg-white p-6 shadow-sm"
        >

          <h2 className="text-2xl font-bold">
            Shipping Details
          </h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full rounded-xl border p-3"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-xl border p-3"
          />

          <input
            type="text"
            name="phone"
            placeholder="Mobile Number"
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded-xl border p-3"
          />

          <textarea
            name="address"
            placeholder="Full Address"
            rows="4"
            value={formData.address}
            onChange={handleChange}
            className="w-full rounded-xl border p-3"
          />

          <div className="grid gap-4 md:grid-cols-3">

            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              className="rounded-xl border p-3"
            />

            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              className="rounded-xl border p-3"
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              className="rounded-xl border p-3"
            />

          </div>

          <h2 className="pt-6 text-2xl font-bold">
            Payment Method
          </h2>

          <label className="flex gap-3">
            <input
              type="radio"
              name="payment"
              value="cod"
              checked={formData.payment === "cod"}
              onChange={handleChange}
            />
            Cash on Delivery
          </label>

          <label className="flex gap-3">
            <input
              type="radio"
              name="payment"
              value="upi"
              checked={formData.payment === "upi"}
              onChange={handleChange}
            />
            UPI
          </label>

          <label className="flex gap-3">
            <input
              type="radio"
              name="payment"
              value="card"
              checked={formData.payment === "card"}
              onChange={handleChange}
            />
            Credit / Debit Card
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-pink-600 py-3 font-bold text-white hover:bg-pink-700"
          >
            Place Order
          </button>

        </form>

        {/* Summary */}
        <div className="sticky top-24 rounded-3xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-2xl font-bold">
            Order Summary
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between text-green-600">
              <span>Delivery</span>
              <span>FREE</span>
            </div>

            <hr />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-pink-600">
                ₹{totalPrice.toLocaleString("en-IN")}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;