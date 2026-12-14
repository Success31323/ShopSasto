"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_OVER = 100;
const SHIPPING_FEE = 5;

function Field({ label, name, value, onChange, error, type = "text", placeholder }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded border px-3 py-2 text-sm outline-none transition duration-200 focus:border-primary ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, loaded } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    address: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Enter your full name";
    if (!/^9\d{9}$/.test(form.phone)) e.phone = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email";
    if (form.city.trim().length < 2) e.city = "Enter your city";
    if (form.address.trim().length < 5) e.address = "Enter your full address";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // Real order saving comes in a later commit
    console.log("Valid form:", form);
  };

  if (!loaded) {
    return (
      <section className="container mx-auto p-10 text-center text-gray-500">
        Loading your cart...
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="container mx-auto p-10 text-center">
        <h1 className="mb-3 text-2xl font-bold">Your cart is empty</h1>
        <Link
          href="/products"
          className="inline-block rounded bg-primary px-6 py-2 font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <section className="container mx-auto grid gap-8 p-6 md:grid-cols-3">

        <h1 className="text-2xl font-bold">Checkout</h1>
    
    
      <div className="h-fit space-y-3 rounded border bg-white p-4">
        <h2 className="text-lg font-bold">Order Summary</h2>

        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 text-sm">
            <img src={item.image} alt={item.name} className="h-12 w-12 object-contain" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-gray-500">Qty: {item.qty}</p>
            </div>
            <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
          </div>
        ))}

        <hr />
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
        </div>
        <hr />
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>


      <form onSubmit={handleSubmit} noValidate className="space-y-4 md:col-span-2">
        <h2 className="text-lg font-semibold">Shipping details</h2>
        
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Full name" name="name" value={form.name} onChange={handleChange} error={errors.name} placeholder="Ram Sharma" />
          <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} error={errors.phone} placeholder="98XXXXXXXX" />
          <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="you@example.com" />
          <Field label="City" name="city" value={form.city} onChange={handleChange} error={errors.city} placeholder="Pokhara" />
        </div>

        <Field label="Full address" name="address" value={form.address} onChange={handleChange} error={errors.address} placeholder="Street, ward, landmark" />

        <button
          type="submit"
          className="w-full rounded bg-primary py-3 font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95"
        >
          Continue
        </button>
      </form>
    </section>
  );
}