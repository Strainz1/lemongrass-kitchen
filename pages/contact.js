import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
      <Head>
        <title>Contact - Lemongrass Kitchen</title>
        <meta name="description" content="Contact Lemongrass Kitchen" />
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
              <a className="hover:text-green-700">Reservations</a>
            </Link>
            <Link href="/contact">
              <a className="text-green-700 font-semibold">Contact</a>
            </Link>
          </div>
        </nav>
      </header>

      <main className="pt-24">
        {/* Page Header */}
        <section className="bg-gradient-to-r from-green-700 to-yellow-600 text-white py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-4xl font-bold">📞 Get In Touch</h1>
            <p className="text-lg mt-2">We'd love to hear from you</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2">Your Name *</label>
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

                  <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2">Email Address *</label>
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

                  <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-700"
                      rows="6"
                      placeholder="Your message here..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-700 text-white font-bold py-3 rounded-lg hover:bg-green-800 transition"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>

                <div className="mb-8">
                  <div className="flex items-start mb-6">
                    <div className="text-4xl mr-4">📍</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Location</h3>
                      <p className="text-gray-700">Lemongrass Kitchen</p>
                      <p className="text-gray-700">Canary Wharf</p>
                      <p className="text-gray-700">London</p>
                    </div>
                  </div>

                  <div className="flex items-start mb-6">
                    <div className="text-4xl mr-4">📞</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Phone</h3>
                      <p className="text-gray-700">+44 20 XXXX XXXX</p>
                    </div>
                  </div>

                  <div className="flex items-start mb-6">
                    <div className="text-4xl mr-4">⏰</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Hours</h3>
                      <p className="text-gray-700">Monday - Sunday</p>
                      <p className="text-gray-700">11:30 AM - 10:00 PM</p>
                      <p className="text-gray-700 text-sm mt-1">Last Orders: 9:30 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="text-4xl mr-4">✉️</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Email</h3>
                      <p className="text-gray-700">info@lemongrasskitchen.com</p>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-700">
                  <h3 className="text-lg font-bold text-green-700 mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <Link href="/menu">
                        <a className="text-green-700 hover:text-green-800 font-semibold">→ View Menu</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/reservations">
                        <a className="text-green-700 hover:text-green-800 font-semibold">→ Book a Table</a>
                      </Link>
                    </li>
                    <li>
                      <a href="tel:+442012345678" className="text-green-700 hover:text-green-800 font-semibold">
                        → Call Now
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-12 bg-gray-100">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Find Us</h2>
            <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-600 text-lg">
                📍 Map Integration Coming Soon - Canary Wharf, London
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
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
            <p>&copy; 2024 Lemongrass Kitchen. All rights reserved. | HALAL CERTIFIED</p>
          </div>
        </div>
      </footer>
    </>
  );
}