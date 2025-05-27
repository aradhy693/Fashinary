const AboutSection = () => {
  return (
    <div className="lg:col-span-1">
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">About Amanda</h3>
        <p className="text-gray-600 leading-relaxed">
          Award-winning fashion designer with a decade of experience in luxury womenswear.
          Specializing in sustainable evening wear that combines modern elegance with timeless
          sophistication. Graduate of Parsons School of Design and passionate about mentoring
          emerging designers.
        </p>
        <div className="mt-4 space-y-2">
          <p className="text-gray-600">
            🎓 <span className="font-medium">Parsons School of Design</span>
          </p>
          <p className="text-gray-600">
            📍 <span className="font-medium">Based in New York City</span>
          </p>
          <p className="text-gray-600">
            🌱 <span className="font-medium">Sustainable fashion advocate</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;