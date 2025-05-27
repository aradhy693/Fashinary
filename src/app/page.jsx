import React from 'react';

const page = () => {
  return (
    <div className="bg-[#F7F7F7] text-[#1E1E1E] min-h-screen">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto mt-20 text-center px-6">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#2B2D42] leading-tight mb-4">
          Build Your Fashion Portfolio. Beautifully.
        </h1>
        <p className="text-[#4B4B4B] text-lg mb-8">
          Showcase your creativity on a platform designed just for fashion designers — clean, professional, and ready to share.
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-[#FF6B6B] hover:bg-[#e85c5c] text-white text-sm font-semibold px-6 py-3 rounded-md transition">
            Create Your Portfolio
          </button>
          <button className="text-[#4B4B4B] text-sm underline hover:text-[#2B2D42] transition">
            Get Started Free
          </button>
        </div>
      </section>

      {/* Why Fashionary */}
      <section className="max-w-3xl mx-auto mt-20 text-center px-6">
        <p className="text-[#4B4B4B] text-lg">
          Instagram shows your work, but Fashionary <strong>elevates</strong> it. Our platform gives fashion designers the tools to build a <strong>professional online presence</strong> — not just social visibility, but structured portfolios, custom profiles, and contact forms tailored to your creative identity.
        </p>
      </section>

      {/* Key Features */}
      <section className="mt-24 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          <div>
            <h3 className="text-xl font-semibold text-[#2B2D42] mb-2">🖼️ Upload Your Work</h3>
            <p className="text-[#4B4B4B] text-sm">Drag and drop your designs — quick, clean, and cloud-optimized.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2B2D42] mb-2">👤 Custom Designer Profile</h3>
            <p className="text-[#4B4B4B] text-sm">Add your bio, links, and personal style to a public profile that reflects <em>you</em>.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2B2D42] mb-2">🔗 Share Instantly</h3>
            <p className="text-[#4B4B4B] text-sm">Share your portfolio link with clients, collaborators, or social media followers.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2B2D42] mb-2">📬 Contact Form Built In</h3>
            <p className="text-[#4B4B4B] text-sm">Let clients reach out without sharing your email. Secure and spam-protected.</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-24 max-w-4xl mx-auto text-center px-6">
        <h2 className="text-3xl font-extrabold text-[#2B2D42] mb-6">Start Showcasing in Minutes</h2>
        <ol className="space-y-4 text-[#4B4B4B] text-lg">
          <li><strong>1.</strong> Sign up with email</li>
          <li><strong>2.</strong> Upload your fashion work</li>
          <li><strong>3.</strong> Get a public portfolio link instantly</li>
        </ol>
      </section>

      {/* Portfolio Preview */}
      <section className="mt-24 max-w-5xl mx-auto text-center px-6">
        <h2 className="text-3xl font-extrabold text-[#2B2D42] mb-4">Designs That Speak for Themselves</h2>
        <p className="text-[#4B4B4B] text-base mb-8">
          See how other fashion creatives are using Fashionary to present their work with confidence and clarity.
        </p>
        {/* Placeholder for images or DALL·E gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md aspect-square"></div>
          <div className="bg-white rounded-lg shadow-md aspect-square"></div>
          <div className="bg-white rounded-lg shadow-md aspect-square"></div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-32 bg-white py-16 text-center px-6 shadow-inner">
        <h2 className="text-3xl font-extrabold text-[#2B2D42] mb-4">Ready to Own Your Creative Identity?</h2>
        <p className="text-[#4B4B4B] mb-6 text-lg">
          Join the growing community of designers turning their style into a brand.
        </p>
        <button className="bg-[#FF6B6B] hover:bg-[#e85c5c] text-white text-sm font-semibold px-6 py-3 rounded-md transition">
          Create Your Free Portfolio
        </button>
      </section>
    </div>
  );
};

export default page;
