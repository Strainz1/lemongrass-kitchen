import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';

const menuData = {
  'Malaysian Specialities': [
    { name: 'Chicken Katsu', description: 'Best Chicken Katsu in London with special Java Curry Sauce', price: '£9.50' },
    { name: 'Rendang Chicken', description: 'Tender chicken in rich coconut and spice sauce', price: '£10.00' },
    { name: 'Laksa', description: 'Creamy curry noodle soup with chicken or prawns', price: '£9.50' },
    { name: 'Satay Chicken', description: 'Grilled marinated chicken skewers with peanut sauce', price: '£8.50' },
  ],
  'Starters & Side Dishes': [
    { name: 'Spring Rolls', description: 'Crispy fried spring rolls (3 pieces)', price: '£4.50' },
    { name: 'Prawn Crackers', description: 'Light and crispy prawn crackers', price: '£2.50' },
    { name: 'Cucumber Salad', description: 'Fresh cucumber with sweet and tangy dressing', price: '£4.00' },
    { name: 'Fried Tofu', description: 'Crispy fried tofu with sweet chili sauce', price: '£5.00' },
  ],
  'Rice Dishes': [
    { name: 'Chicken Fried Rice', description: 'Fragrant rice with chicken and vegetables', price: '£8.00' },
    { name: 'Prawn Fried Rice', description: 'Fried rice with fresh prawns', price: '£9.50' },
    { name: 'Egg Fried Rice', description: 'Simple and classic with scrambled egg', price: '£6.50' },
    { name: 'Mixed Vegetable Fried Rice', description: 'Colorful mix of fresh vegetables', price: '£7.00' },
  ],
  'Noodles': [
    { name: 'Pad Thai', description: 'Stir-fried rice noodles with tamarind sauce', price: '£8.50' },
    { name: 'Chow Mein', description: 'Crispy noodles with chicken and mixed vegetables', price: '£8.00' },
    { name: 'Laksabon', description: 'Egg noodles in creamy curry broth', price: '£9.00' },
    { name: 'Stir Fried Rice Noodles', description: 'Fresh rice noodles with your choice of protein', price: '£8.50' },
  ],
  'Curries': [
    { name: 'Green Curry', description: 'Spicy green curry with chicken or prawns', price: '£9.50' },
    { name: 'Red Curry', description: 'Medium spiced red curry with bamboo shoots', price: '£9.50' },
    { name: 'Massaman Curry', description: 'Mild curry with peanut and potato', price: '£9.50' },
    { name: 'Panang Curry', description: 'Rich and creamy peanut curry', price: '£9.50' },
  ],
  'Donburi': [
    { name: 'Teriyaki Chicken Donburi', description: 'Rice bowl with glazed chicken and vegetables', price: '£8.50' },
    { name: 'Katsudon', description: 'Crispy chicken katsu over rice with egg sauce', price: '£9.00' },
    { name: 'Vegetable Donburi', description: 'Mixed vegetables over fragrant rice', price: '£7.50' },
    { name: 'Prawn Tempura Donburi', description: 'Crispy prawn tempura on rice bed', price: '£9.50' },
  ],
};

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('Malaysian Specialities');
  const categories = Object.keys(menuData);

  return (
    <>
      <Head>
        <title>Menu - Lemongrass Kitchen</title>
        <meta name="description" content="Browse our full menu of authentic Malaysian dishes" />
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
              <a className="text-amber-600 font-medium">Menu</a>
            </Link>
            <Link href="/reservations">
              <a className="hover:text-amber-600 transition font-medium">Reservations</a>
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
            <h1 className="text-4xl font-bold">Our Menu</h1>
            <p className="text-lg text-amber-600 mt-2">Authentic Malaysian, Thai & Asian Cuisine</p>
          </div>
        </section>

        {/* Menu Content */}
        <section className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-6">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-12 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg font-semibold transition ${
                    selectedCategory === category
                      ? 'bg-amber-600 text-white'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Menu Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuData[selectedCategory].map((item, index) => (
                <div key={index} className="bg-gray-800 border-l-4 border-amber-600 p-6 rounded-lg hover:bg-gray-750 transition">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white">{item.name}</h3>
                    <span className="text-amber-600 font-bold text-lg">{item.price}</span>
                  </div>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Allergen Note */}
            <div className="mt-16 bg-amber-700 border-l-4 border-amber-600 p-6 rounded-lg">
              <p className="text-white mb-2">
                <strong>⚠️ Allergen Information:</strong> All dishes may contain traces of common allergens. For detailed allergen information, please contact us at <strong>+44 20 7537 9392</strong>
              </p>
              <p className="text-white">
                <strong>✅ HALAL Certified:</strong> All dishes are halal except where stated. We do not serve pork.
              </p>
            </div>

            {/* Order CTA */}
            <div className="mt-16 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Order?</h2>
              <p className="text-gray-300 mb-6">Order online for delivery or call us for pickup</p>
              <Link href="/contact">
                <a className="bg-amber-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-amber-700 transition inline-block">
                  Place an Order
                </a>
              </Link>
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