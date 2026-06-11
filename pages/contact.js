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
              <a className="hover:text-amber-600 transition font-medium">Reservations</a>
            </Link>
            <Link href="/contact">
              <a className="text-amber-600 font-medium">Contact</a>
            </Link>
          </div>
        </nav>
      </header>

      <main className="pt-24">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-gray-900 to-gray-800 text-white py-12">
          <div className="max-w-7xl mx-auto px-6">
            <h1 className="text-4xl font-bold">Get In Touch</h1>
            <p className="text-lg text-amber-600 mt-2">We'd love to hear from you</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label className="block text-gray-300 font-bold mb-2">Your Name *</label>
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

                  <div className="mb-6">
                    <label className="block text-gray-300 font-bold mb-2">Email Address *</label>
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

                  <div className="mb-6">
                    <label className="block text-gray-300 font-bold mb-2">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-300 font-bold mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-amber-600"
                      rows="6"
                      placeholder="Your message here..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-600 text-white font-bold py-3 rounded hover:bg-amber-700 transition"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-white mb-8">Contact Information</h2>

                <div className="mb-8 space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-amber-600 mb-2">📍 Location</h3>
                    <p className="text-gray-300">Lemongrass Kitchen</p>
                    <p className="text-gray-300">185 Marsh Wall</p>
                    <p className="text-gray-300">London, E14 9SH</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-amber-600 mb-2">📞 Phone</h3>
                    <p className="text-gray-300">+44 20 7537 9392</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-amber-600 mb-2">🕐 Hours</h3>
                    <p className="text-gray-300">Monday - Sunday</p>
                    <p className="text-gray-300">11:30 AM - 10:00 PM</p>
                    <p className="text-gray-300 text-sm mt-1">Last Orders: 9:30 PM</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-amber-600 mb-2">📧 Email</h3>
                    <p className="text-gray-300">info@lemongrasskitchen.com</p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-amber-600 mb-2">📸 Follow Us</h3>
                    <a href="https://www.instagram.com/lemongrasslondon/" target="_blank" rel="noopener noreferrer" className="text-amber-600 hover:text-amber-500 font-semibold">
                      Instagram: @lemongrasslondon
                    </a>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 mt-8">
                  <h3 className="text-lg font-bold text-amber-600 mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <Link href="/menu">
                        <a className="text-amber-600 hover:text-amber-500 font-semibold">→ View Menu</a>
                      </Link>
                    </li>
                    <li>
                      <Link href="/reservations">
                        <a className="text-amber-600 hover:text-amber-500 font-semibold">→ Book a Table</a>
                      </Link>
                    </li>
                    <li>
                      <a href="tel:+442075379392" className="text-amber-600 hover:text-amber-500 font-semibold">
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
        <section className="py-16 bg-gray-800">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Find Us on the Map</h2>
            <div className="bg-gray-700 rounded-lg h-96 flex items-center justify-center border border-gray-600">
              <p className="text-gray-400 text-lg">
                📍 185 Marsh Wall, London, E14 9SH
              </p>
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
              <p className="text-sm">Authentic Malaysian restaurant serving Canary Wharf since 2009</p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Location</h4>
              <p className="text-sm">185 Marsh Wall</p>
              <p className="text-sm">London, E14 9SH</p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Hours</h4>
              <p className="text-sm">Mon-Sun: 11:30 AM - 10:00 PM</p>
              <p className="text-sm">Last Orders: 9:30 PM</p>
            </div>
            <div>
              <h4 className="font-bold text-lg text-amber-600 mb-4">Contact</h4>
              <p className="text-sm">📞 +44 20 7537 9392</p>
              <p className="text-sm">📧 info@lemongrasskitchen.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 Lemongrass Kitchen. All rights reserved. | HALAL CERTIFIED</p>
          </div>
        </div>
      </footer>
    </>
  );
}