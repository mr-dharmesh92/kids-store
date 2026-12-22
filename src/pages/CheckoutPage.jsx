import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiTruck } from "react-icons/fi";
import { useCart } from "../context/useCart";
import {
  calculateOrderTotals,
  DELIVERY_SUMMARY,
  formatINR,
} from "../utils/pricing";

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  payment: "cod",
};

function createOrderRef() {
  return `KN-${Date.now().toString().slice(-6)}`;
}

function validateForm(formData) {
  const errors = {};

  if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  const digits = formData.phone.replace(/\D/g, "");
  if (!/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!formData.address.trim() || formData.address.trim().length < 10) {
    errors.address = "Please enter your complete street address.";
  }

  if (!formData.city.trim()) {
    errors.city = "City is required.";
  }

  if (!formData.state.trim()) {
    errors.state = "State is required.";
  }

  if (!/^\d{6}$/.test(formData.pincode.trim())) {
    errors.pincode = "Enter a valid 6-digit pincode.";
  }

  return errors;
}

function CheckoutPage() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const { subtotal, deliveryFee, total, isFreeDelivery, remainingForFreeDelivery } =
    calculateOrderTotals(totalPrice);

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-3xl border border-[#E8DDD2] bg-white p-10 text-center shadow-sm">
          <h1 className="text-3xl font-black text-[#3A241D]">
            Your Cart is Empty
          </h1>
          <p className="mt-3 text-[#7B6B63]">
            Add products to your cart before proceeding to checkout.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex rounded-full bg-[#5A322A] px-8 py-3 font-semibold text-white transition hover:bg-[#4A2720]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const orderSummary = {
      orderRef: createOrderRef(),
      itemsCount: totalItems,
      subtotal,
      deliveryFee,
      total,
      paymentMethod: formData.payment,
      customerName: formData.fullName.trim(),
    };

    clearCart();
    toast.success("Order placed successfully!");
    navigate("/order-success", { state: { order: orderSummary } });
  };

  const fieldClass = (field) =>
    `w-full rounded-xl border p-3 outline-none transition focus:ring-2 ${
      errors[field]
        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
        : "border-[#E8DDD2] focus:border-[#5A322A] focus:ring-[#F5EEE8]"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-black text-[#3A241D] sm:text-4xl">
        Checkout
      </h1>

      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <form
          onSubmit={handlePlaceOrder}
          noValidate
          className="space-y-5 rounded-3xl border border-[#E8DDD2] bg-white p-6 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-[#3A241D]">
            Shipping Details
          </h2>

          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={handleChange}
              className={fieldClass("fullName")}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={fieldClass("email")}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
                Mobile Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={formData.phone}
                onChange={handleChange}
                className={fieldClass("phone")}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="address" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
              Full Address
            </label>
            <textarea
              id="address"
              name="address"
              placeholder="House/Flat no., Street, Area, Landmark"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              className={fieldClass("address")}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-red-600">{errors.address}</p>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label htmlFor="city" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
                City
              </label>
              <input
                id="city"
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className={fieldClass("city")}
              />
              {errors.city && (
                <p className="mt-1 text-xs text-red-600">{errors.city}</p>
              )}
            </div>

            <div>
              <label htmlFor="state" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
                State
              </label>
              <input
                id="state"
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                className={fieldClass("state")}
              />
              {errors.state && (
                <p className="mt-1 text-xs text-red-600">{errors.state}</p>
              )}
            </div>

            <div>
              <label htmlFor="pincode" className="mb-1.5 block text-sm font-semibold text-[#3A241D]">
                Pincode
              </label>
              <input
                id="pincode"
                type="text"
                name="pincode"
                placeholder="6-digit pincode"
                maxLength={6}
                value={formData.pincode}
                onChange={handleChange}
                className={fieldClass("pincode")}
              />
              {errors.pincode && (
                <p className="mt-1 text-xs text-red-600">{errors.pincode}</p>
              )}
            </div>
          </div>

          <div className="pt-4">
            <h2 className="mb-3 text-2xl font-bold text-[#3A241D]">
              Payment Method
            </h2>

            <div className="space-y-2">
              {[
                { value: "cod", label: "Cash on Delivery" },
                { value: "upi", label: "UPI (demo — Razorpay connects in Phase 4)" },
                { value: "card", label: "Credit / Debit Card (demo — Razorpay connects in Phase 4)" },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${
                    formData.payment === option.value
                      ? "border-[#5A322A] bg-[#F5EEE8]"
                      : "border-[#E8DDD2] hover:bg-[#FCFAF8]"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={option.value}
                    checked={formData.payment === option.value}
                    onChange={handleChange}
                    className="accent-[#5A322A]"
                  />
                  <span className="text-sm font-medium text-[#3A241D]">
                    {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-[#5A322A] py-3.5 font-bold text-white transition hover:bg-[#4A2720]"
          >
            Place Order · {formatINR(total)}
          </button>
        </form>

        <div className="sticky top-24 h-fit rounded-3xl border border-[#E8DDD2] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-2xl font-bold text-[#3A241D]">
            Order Summary
          </h2>

          <div className="mb-5 max-h-60 space-y-3 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-14 w-14 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#3A241D]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#7B6B63]">
                    Qty: {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#5A322A]">
                  {formatINR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <hr className="mb-4 border-[#E8DDD2]" />

          <div className="space-y-3 text-[#3A241D]">
            <div className="flex justify-between">
              <span className="text-[#7B6B63]">Items</span>
              <span className="font-semibold">{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#7B6B63]">Subtotal</span>
              <span className="font-semibold">{formatINR(subtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-[#7B6B63]">Delivery</span>
              <span className={isFreeDelivery ? "font-semibold text-green-700" : "font-semibold"}>
                {isFreeDelivery ? "FREE" : formatINR(deliveryFee)}
              </span>
            </div>

            <div className="flex items-start gap-2 rounded-2xl bg-[#F5EEE8] p-3 text-xs text-[#5A322A]">
              <FiTruck className="mt-0.5 shrink-0" />
              <span>
                {isFreeDelivery
                  ? DELIVERY_SUMMARY
                  : `Add ${formatINR(remainingForFreeDelivery)} more for free delivery.`}
              </span>
            </div>

            <hr className="border-[#E8DDD2]" />

            <div className="flex justify-between text-2xl font-bold">
              <span>Total</span>
              <span className="text-[#5A322A]">{formatINR(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
