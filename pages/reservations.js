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
    alert('Thank you for your reservation request! We will contact you within 2 hours to confirm.');
    setFormData({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' });
  };

  return (
    <>
      <Head>
        <title>Reservations - Lemongrass Kitchen</title>
        <meta name="description" content="Book a table at Lemongrass Kitchen" />
      </Head>

      {/* Header */}
      <header className="fixed top-0 w-full bg-gray-900 shadow-lg z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/">
            <a className="text-2xl font-bold text-amber-600">🍋 Lemongrass Kitchen</a>
          </Link>
          <div className="flex gap-8 text-white">
            <Link href="/">
              <a className="hover:text-amber-600 transition font-medium">Home</a>
            </Link>
            <Link href="/menu">
              <a className="hover:text-amber-600 transition font-medium">Menu</a>
            </Link>
            <Link href="/reservations">
              <a className="text-amber-600 font-medium">Reservations</a>
            </Link>
            <Link href="/contact">
              <a className="hover:text-amber-600 transition font-medium">Contact</a>
            </Link>
          </div>
        </nav>
      </header>

      <main className="pt-24">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-gray-900 to-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl font-bold">Book a Table</h1>
            <p className="text-lg text-amber-600 mt-2">Reserve your spot at Lemongrass Kitchen</p>
          </div>
        </section>

        {/* Reservation Form */}
        <section className="py-16 bg-gray-900">
          <div className="max-w-2xl mx-auto px-6">
            <div className="bg-gray-800 rounded-lg shadow-lg p-8 border border-gray-700">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                      placeholder="+44 20 XXXX XXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Date *</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Time *</label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 font-bold mb-2">Number of Guests *</label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-300 font-bold mb-2">Special Requests (Optional)</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                    rows="4"
                    placeholder="Any dietary requirements or special occasions?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 text-white font-bold py-3 rounded hover:bg-amber-700 transition"
                >
                  Request Reservation
                </button>
              </form>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="text-xl font-bold text-amber-600 mb-4">⏰ Hours of Operation</h3>
                <p className="text-gray-300 mb-2"><strong>Monday - Sunday</strong></p>
                <p className="text-gray-300">11:30 AM - 10:00 PM</p>
                <p className="text-gray-300 mt-4"><strong>Last Orders:</strong> 9:30 PM</p>
              </div>

              <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                <h3 className="text-xl font-bold text-amber-600 mb-4">📍 Location</h3>
                <p className="text-gray-300 mb-2"><strong>Lemongrass Kitchen</strong></p>
                <p className="text-gray-300">185 Marsh Wall</p>
                <p className="text-gray-300">London, E14 9SH</p>
                <p className="text-gray-300 mt-4">📞 +44 20 7537 9392</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Lemongrass Kitchen</h4>
              <p className="text-sm">Authentic Malaysian restaurant</p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Location</h4>
              <p className="text-sm">185 Marsh Wall, London, E14 9SH</p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Hours</h4>
              <p className="text-sm">Mon-Sun: 11:30 AM - 10:00 PM</p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Contact</h4>
              <p className="text-sm">+44 20 7537 9392</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Lemongrass Kitchen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}