import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';

export default function Reservations() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your reservation request! We will contact you soon to confirm.');
    setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
  };

  return (
    <>
      <Head>
        <title>Reservations - Lemongrass Kitchen</title>
        <meta name="description" content="Book a table at Lemongrass Kitchen" />
      </Head>

      {/* Header */}
      <header className="fixed top-0 w-full bg-white shadow-md z-50">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <a className="text-2xl font-bold text-green-700">🍋 Lemongrass Kitchen</a>
          </Link>
          <div className="flex gap-6">
            <Link href="/">
              <a className="hover:text-green-700">Home</a>
            </Link>
            <Link href="/menu">
              <a className="hover:text-green-700">Menu</a>
            </Link>
            <Link href="/reservations">
              <a className="text-green-700 font-semibold">Reservations</a>
            </Link>
            <Link href="/contact">
              <a className="hover:text-green-700">Contact</a>
            </Link>
          </div>
        </nav>
      </header>

      <main className="pt-24">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-green-700 to-yellow-600 text-white py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-4xl font-bold">📅 Book a Table</h1>
            <p className="text-lg mt-2">Reserve your spot at Lemongrass Kitchen</p>
          </div>
        </section>

        {/* Reservation Form */}
        <section className="py-12">
          <div className="max-w-2xl mx-auto px-4">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Name */}
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                      placeholder="+44 20 XXXX XXXX"
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                    />
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">Time *</label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                    />
                  </div>

                  {/* Guests */}
                  <div>
                    <label className="block text-gray-700 font-bold mb-2">Number of Guests *</label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="mb-6">
                  <label className="block text-gray-700 font-bold mb-2">Special Requests (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                    rows="4"
                    placeholder="Any dietary requirements or special occasions?"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-green-700 text-white font-bold py-3 rounded-lg hover:bg-green-800 transition"
                >
                  Request Reservation
                </button>
              </form>

              <p className="text-gray-600 text-sm mt-4 text-center">
                We will contact you within 2 hours to confirm your reservation.
              </p>
            </div>

            {/* Restaurant Info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-700">
                <h3 className="text-xl font-bold text-green-700 mb-4">⏰ Hours of Operation</h3>
                <p className="text-gray-700 mb-2"><strong>Monday - Sunday</strong></p>
                <p className="text-gray-700">11:30 AM - 10:00 PM</p>
                <p className="text-gray-700 mt-4"><strong>Last Orders:</strong> 9:30 PM</p>
              </div>

              <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-600">
                <h3 className="text-xl font-bold text-yellow-700 mb-4">📍 Location</h3>
                <p className="text-gray-700 mb-2"><strong>Lemongrass Kitchen</strong></p>
                <p className="text-gray-700">Canary Wharf</p>
                <p className="text-gray-700">London</p>
                <p className="text-gray-700 mt-4">📞 +44 20 XXXX XXXX</p>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold mb-6">❓ Frequently Asked Questions</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2">What is the dress code?</h4>
                  <p className="text-gray-700">Smart casual. No specific dress code required.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2">Do you accommodate large groups?</h4>
                  <p className="text-gray-700">Yes! We accommodate groups up to 12+ people. Please mention this in your reservation.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2">Do you have vegetarian options?</h4>
                  <p className="text-gray-700">Yes, we offer vegetarian dishes. Please ask your server for options.</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-800 mb-2">Is the restaurant halal?</h4>
                  <p className="text-gray-700">Yes, we are HALAL certified. All dishes are halal except where stated.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">🍋 Lemongrass Kitchen</h4>
              <p className="text-gray-400">Authentic Malaysian restaurant since 2009</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Hours</h4>
              <p className="text-gray-400">Mon-Sun: 11:30 AM - 10:00 PM</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <p className="text-gray-400">📍 Canary Wharf, London</p>
              <p className="text-gray-400">📞 +44 20 XXXX XXXX</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Lemongrass Kitchen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}