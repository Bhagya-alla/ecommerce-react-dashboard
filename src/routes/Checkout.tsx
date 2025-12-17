
import { useState } from 'react'
export default function Checkout() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', address: '' })
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!form.name||!form.email||!form.address) return alert('Please fill all fields'); setSubmitted(true) }
  return (
    <section>
      <h1>Checkout</h1>
      {submitted ? (
        <div className="notice">Thank you! Your order has been placed.</div>
      ) : (
        <form className="form" onSubmit={onSubmit}>
          <label>Name<input className="input" name="name" value={form.name} onChange={onChange} /></label>
          <label>Email<input className="input" name="email" value={form.email} onChange={onChange} /></label>
          <label>Address<input className="input" name="address" value={form.address} onChange={onChange} /></label>
          <button className="btn" type="submit">Submit Order</button>
        </form>
      )}
    </section>
  )
}
