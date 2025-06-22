import Link from 'next/link';
import { Brush, Sparkles, Palette, CheckCircle } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl text-center mx-auto">
            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl leading-tight mb-6">
              Craft Your Fashion Legacy
              <span className="block mt-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Connect ∙ Inspire ∙ Grow
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              The global stage for fashion innovators to showcase collections,
              collaborate with creatives, and accelerate their careers.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start Your Journey
                <Sparkles className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl mb-4">
              Designed for Creative Success
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to build and grow your fashion brand
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-2xl transition-all hover:transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-6">
                <Brush className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Digital Portfolio</h3>
              <p className="text-gray-600">
                Create stunning portfolio pages with smart layouts and
                immersive media galleries.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl transition-all hover:transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-pink-50 rounded-xl flex items-center justify-center mb-6">
                <Palette className="w-7 h-7 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Trend Analytics</h3>
              <p className="text-gray-600">
                Real-time insights into trending styles, colors, and
                materials in the fashion world.
              </p>
            </div>

            <div className="p-6 bg-white rounded-2xl transition-all hover:transform hover:-translate-y-2">
              <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Collaboration Hub</h3>
              <p className="text-gray-600">
                Connect with photographers, models, and agencies to
                bring your visions to life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 md:text-4xl">
              Ready to Revolutionize Your Fashion Career?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join thousands of designers already growing their brands on FashionConnect
            </p>
            <Link
              href="/sign-up"
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-purple-600 bg-white hover:bg-gray-50 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Get Started
              <CheckCircle className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
