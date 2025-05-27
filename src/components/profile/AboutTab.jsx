const AboutTab = ({ content }) => (
  <div className="grid md:grid-cols-2 gap-8">
    <div className="space-y-4">
      <h3 className="text-2xl font-bold">About Me</h3>
      <p className="text-gray-600 leading-relaxed">
        {content.bio || 'No bio available'}
      </p>
    </div>

    <div className="space-y-4">
      <div className="space-y-2">
        <h4 className="font-semibold">Expertise</h4>
        <div className="flex flex-wrap gap-2">
          {content.expertise?.map((skill) => (
            <span 
              key={skill}
              className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold">Location</h4>
        <p className="text-gray-600">{content.location || 'Not specified'}</p>
      </div>
    </div>
  </div>
);