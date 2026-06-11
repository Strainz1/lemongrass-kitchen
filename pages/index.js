import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Lemongrass Kitchen - Authentic Malaysian Restaurant</title>
        <meta name="description" content="Authentic Malaysian dishes in Canary Wharf, London. Famous for our Best Chicken Katsu. Halal certified." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Header */}
      <header className="fixed top-0 w-full bg-white shadow-md z-50">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-green-700">🍋 Lemongrass Kitchen</div>
          <div className="flex gap-6">
            <Link href="/">
              <a className="hover:text-green-700 font-semibold">Home</a>
            </Link>
            <Link href="/menu">
              <a className="hover:text-green-700 font-semibold">Menu</a>
            </Link>
            <Link href="/reservations">
              <a className="hover:text-green-700 font-semibold">Reservations</a>
            </Link>
            <Link href="/contact">
              <a className="hover:text-green-700 font-semibold">Contact</a>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-r from-green-700 to-yellow-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">🍜 Lemongrass Kitchen</h1>
          <p className="text-xl mb-6">Authentic Malaysian Cuisine in Canary Wharf</p>
          <p className="text-lg mb-8">Freshly cooked by expert Malaysian chefs since 2009</p>
          <div className="flex gap-4 justify-center">
            <Link href="/menu">
              <a className="bg-white text-green-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">
                View Menu
              </a>
            </Link>
            <Link href="/reservations">
              <a className="bg-yellow-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-yellow-600">
                Book a Table
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold mb-3">4.5 Stars</h3>
              <p className="text-gray-600">Rated excellent by 296 customers</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">🍗</div>
              <h3 className="text-2xl font-bold mb-3">Famous Katsu</h3>
              <p className="text-gray-600">Best Chicken Katsu in London with special Java Curry Sauce</p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition">
              <div className="text-5xl mb-4">🚫</div>
              <h3 className="text-2xl font-bold mb-3">No MSG</h3>
              <p className="text-gray-600">Pure authentic flavors, never add MSG to our food</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Us</h2>
              <p className="text-lg text-gray-700 mb-4">
                Operating since 2009, Lemongrass Kitchen brings authentic Malaysian, Thai, and Asian flavors to Canary Wharf.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our expert Malaysian chefs prepare every dish fresh with quality ingredients and traditional recipes.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                <strong>HALAL CERTIFIED:</strong> All dishes are halal (except where stated). We do not serve pork.
              </p>
              <div className="flex gap-4">
                <div>
                  <h4 className="font-bold text-green-700">📍 Location</h4>
                  <p>Canary Wharf, London</p>
                </div>
                <div>
                  <h4 className="font-bold text-green-700">📞 Phone</h4>
                  <p>+44 20 XXXX XXXX</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-200 to-yellow-200 rounded-lg h-80 flex items-center justify-center">
              <div className="text-6xl">🥢</div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Our Menu</h2>
          <p className="text-center text-gray-600 mb-12">Explore our authentic dishes</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
              <div className="text-4xl mb-2">🇲🇾</div>
              <h3 className="font-bold">Malaysian Specialities</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
              <div className="text-4xl mb-2">🍤</div>
              <h3 className="font-bold">Starters</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
              <div className="text-4xl mb-2">🍚</div>
              <h3 className="font-bold">Rice Dishes</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
              <div className="text-4xl mb-2">🍝</div>
              <h3 className="font-bold">Noodles</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
              <div className="text-4xl mb-2">🥘</div>
              <h3 className="font-bold">Curries</h3>
            </div>
            <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition cursor-pointer">
              <div className="text-4xl mb-2">🍱</div>
              <h3 className="font-bold">Donburi</h3>
            </div>
          </div>

          <div className="text-center">
            <Link href="/menu">
              <a className="bg-green-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800">
                View Full Menu
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-700 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Experience Great Food?</h2>
          <p className="text-xl mb-8">Book your table or order online today</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/reservations">
              <a className="bg-white text-green-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100">
                Make a Reservation
              </a>
            </Link>
            <Link href="/contact">
              <a className="bg-yellow-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-yellow-600">
                Contact Us
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-lg mb-4">🍋 Lemongrass Kitchen</h4>
              <p className="text-gray-400">Authentic Malaysian restaurant in Canary Wharf since 2009</p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Hours</h4>
              <p className="text-gray-400">Mon-Sun: 11:30 AM - 10:00 PM</p>
              <p className="text-gray-400">Last orders: 9:30 PM</p>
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