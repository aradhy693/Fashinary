 import React from 'react';
import Image from 'next/image';

const PortfolioGrid = ({ portfolios }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {portfolios?.map(portfolio => (
        <div key={portfolio._id} className="group relative overflow-hidden rounded-xl shadow-lg">
          <Image
            src={portfolio.images[0]}
            alt={portfolio.title}
            width={400}
            height={300}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
            <div className="text-white">
              <h3 className="font-bold text-xl">{portfolio.title}</h3>
              <p className="text-sm line-clamp-2">{portfolio.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioGrid;