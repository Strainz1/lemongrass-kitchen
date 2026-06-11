import Head from 'next/head';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Head>
        <title>Lemongrass Kitchen - Authentic Malaysian Restaurant in Canary Wharf</title>
        <meta name="description" content="Authentic Malaysian cuisine in Canary Wharf, London. Award-winning Chicken Katsu with Java Curry Sauce. HALAL certified. Established 2009." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      {/* Header */}
      <header className="fixed top-0 w-full bg-gray-900 shadow-lg z-50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-amber-600">🍋 Lemongrass Kitchen</div>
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
              <a className="hover:text-amber-600 transition font-medium">Contact</a>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-6xl mb-6">🍋</div>
          <h1 className="text-5xl font-bold mb-4">Lemongrass Kitchen</h1>
          <p className="text-xl text-amber-600 mb-2">Authentic Malaysian Cuisine</p>
          <p className="text-gray-300 mb-8">Est. 2009 • Canary Wharf, London</p>
          <div className="flex gap-4 justify-center">
            <Link href="/menu">
              <a className="bg-amber-600 text-white px-8 py-3 rounded hover:bg-amber-700 transition font-semibold">
                Explore Menu
              </a>
            </Link>
            <Link href="/reservations">
              <a className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded hover:bg-amber-600 hover:text-white transition font-semibold">
                Reserve Table
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-16">Why Lemongrass Kitchen?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold text-white mb-3">4.5 Stars</h3>
              <p className="text-gray-300">Rated excellent by 296 customers</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🍗</div>
              <h3 className="text-2xl font-bold text-white mb-3">Signature Katsu</h3>
              <p className="text-gray-300">Best Chicken Katsu in London with special Java Curry Sauce</p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🇲🇾</div>
              <h3 className="text-2xl font-bold text-white mb-3">Authentic</h3>
              <p className="text-gray-300">Expert Malaysian chefs, traditional recipes, no MSG</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">About Us</h2>
              <p className="text-gray-300 text-lg mb-4">
                Since 2009, Lemongrass Kitchen has been serving authentic Malaysian, Thai, and Asian cuisine to the vibrant Canary Wharf community.
              </p>
              <p className="text-gray-300 text-lg mb-4">
                Our expert Malaysian chefs prepare every dish fresh using premium ingredients and time-honoured recipes.
              </p>
              <p className="text-gray-300 text-lg mb-6">
                <strong className="text-amber-600">HALAL CERTIFIED</strong> • All dishes are halal except where stated • We do not serve pork
              </p>
              <div className="space-y-3 text-gray-300">
                <p><strong className="text-amber-600">📍 Location:</strong> 185 Marsh Wall, London, E14 9SH</p>
                <p><strong className="text-amber-600">📞 Phone:</strong> +44 20 7537 9392</p>
                <p><strong className="text-amber-600">🕐 Hours:</strong> Mon-Sun 11:30 AM - 10:00 PM (Last orders: 9:30 PM)</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-lg h-96 flex items-center justify-center">
              <div className="text-7xl">🥢</div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-4">Our Menu</h2>
          <p className="text-center text-gray-300 mb-16">Explore authentic dishes from Malaysia and across Asia</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gray-900 p-6 rounded-lg text-center hover:bg-amber-700 transition cursor-pointer">
              <div className="text-4xl mb-3">🇲🇾</div>
              <h3 className="font-bold text-white">Malaysian Specialities</h3>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg text-center hover:bg-amber-700 transition cursor-pointer">
              <div className="text-4xl mb-3">🍤</div>
              <h3 className="font-bold text-white">Starters</h3>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg text-center hover:bg-amber-700 transition cursor-pointer">
              <div className="text-4xl mb-3">🍚</div>
              <h3 className="font-bold text-white">Rice Dishes</h3>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg text-center hover:bg-amber-700 transition cursor-pointer">
              <div className="text-4xl mb-3">🍝</div>
              <h3 className="font-bold text-white">Noodles</h3>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg text-center hover:bg-amber-700 transition cursor-pointer">
              <div className="text-4xl mb-3">🥘</div>
              <h3 className="font-bold text-white">Curries</h3>
            </div>
            <div className="bg-gray-900 p-6 rounded-lg text-center hover:bg-amber-700 transition cursor-pointer">
              <div className="text-4xl mb-3">🍱</div>
              <h3 className="font-bold text-white">Donburi</h3>
            </div>
          </div>

          <div className="text-center">
            <Link href="/menu">
              <a className="bg-amber-600 text-white px-8 py-3 rounded hover:bg-amber-700 transition font-semibold inline-block">
                View Full Menu
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Allergen Notice */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-amber-700 border-l-4 border-amber-600 p-6 rounded">
            <h3 className="text-xl font-bold text-white mb-4">⚠️ Allergen Information</h3>
            <p className="text-gray-100 mb-4">
              All dishes may contain traces of the following allergens: Gluten, Crustaceans, Eggs, Fish, Peanuts, Soybeans, Milk, Nuts (e.g. almonds, hazelnuts, walnuts, cashews, pecan nuts, Brazil nuts, pistachio nuts, macadamia nuts), Celery, Mustard, Sesame, Sulphur dioxide/sulphites, Lupin, Molluscs.
            </p>
            <p className="text-gray-100">
              For any questions regarding the allergen contents of specific dishes, please contact the restaurant directly at <strong>+44 20 7537 9392</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* Age Restriction */}
      <section className="py-12 bg-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gray-900 border-l-4 border-amber-600 p-6 rounded">
            <h3 className="text-xl font-bold text-white mb-2">🔞 Age Restriction</h3>
            <p className="text-gray-300">
              Alcohol is not for sale to people under the age of 18. Identification will be requested for anyone appearing under the age of 25.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-amber-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Experience Authentic Asian Cuisine</h2>
          <p className="text-lg mb-10">Reserve your table or order online today</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/reservations">
              <a className="bg-white text-amber-700 px-8 py-3 rounded hover:bg-gray-100 transition font-semibold">
                Make a Reservation
              </a>
            </Link>
            <Link href="/contact">
              <a className="border-2 border-white text-white px-8 py-3 rounded hover:bg-white hover:text-amber-700 transition font-semibold">
                Get in Touch
              </a>
            </Link>
          </div>
        </div>
      </section>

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
              <a href="https://www.instagram.com/lemongrasslondon/" target="_blank" rel="noopener noreferrer" className="text-sm text-amber-600 hover:text-amber-500">📸 Instagram</a>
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