const ContactTab = ({ info }) => {
  const isValidUrl = (str) => {
    try { 
      return Boolean(new URL(str)); 
    } catch(e) { 
      return false; 
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <h3 className="text-2xl font-bold">Contact Information</h3>
        <div className="space-y-2">
          <p className="text-gray-600">
            <span className="font-medium">Email:</span> {info.email}
          </p>
          {info.portfolioUrl && (
            <p className="text-gray-600">
              <span className="font-medium">Portfolio:</span>{' '}
              {isValidUrl(info.portfolioUrl) ? (
                <a 
                  href={info.portfolioUrl} 
                  className="text-purple-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {info.portfolioUrl}
                </a>
              ) : (
                info.portfolioUrl
              )}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-bold">Social Links</h3>
        <div className="flex space-x-4">
          {Object.entries(info.social || {}).map(([platform, url]) => (
            isValidUrl(url) && (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"
              >
                <span className="sr-only">{platform}</span>
                <img 
                  src={`/social-icons/${platform}.svg`} 
                  alt={platform}
                  className="w-6 h-6"
                />
              </a>
            )
          ))}
        </div>
      </div>
    </div>
  );
};