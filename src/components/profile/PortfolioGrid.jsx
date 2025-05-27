'use client';
import Image from 'next/image';

const PortfolioGrid = ({ portfolios }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {portfolios?.map(portfolio => (
        <div key={portfolio._id} className="relative group">
          <Image
            src={portfolio.images[0]}
            alt={portfolio.title}
            width={400}
            height={300}
            className="rounded-lg object-cover h-48 w-full"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
            <p className="text-white opacity-0 group-hover:opacity-100">
              {portfolio.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};