const ContactTab = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h3 className="text-2xl font-bold text-gray-900">Contact Amanda</h3>
      <div className="space-y-2">
        <p className="flex items-center gap-2 text-gray-600">
          📧 <span className="font-medium">amanda@fashiondesign.com</span>
        </p>
        <p className="flex items-center gap-2 text-gray-600">
          📱 <span className="font-medium">+1 (555) 123-4567</span>
        </p>
        <p className="flex items-center gap-2 text-gray-600">
          🌐 <span className="font-medium">www.amandaharvey-fashion.com</span>
        </p>
      </div>
    </div>
  );
};

export default ContactTab;