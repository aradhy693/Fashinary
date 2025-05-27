// components/ToasterProvider.jsx
'use client';
import { Toaster } from 'react-hot-toast';

export default function ToasterProvider() {
  return (
    <Toaster
      position="bottom-center"
      toastOptions={{
        className: '!bg-white !text-gray-900 !border !border-gray-200',
        error: {
          iconTheme: { primary: '#ef4444', secondary: 'white' },
        },
      }}
    />
  );
}