'use client';
import React, { useState } from 'react';
import SignInForm from '@/components/auth/SignInForm';
import SignUpForm from '@/components/auth/SignUpForm';
const Page = () => {
    const [showSignUp, setShowSignUp] = useState(false);

    return (
        <div className="relative bg-gradient-to-bl from-blue-100 via-transparent">
            <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto">
                <div className="grid items-center md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Content */}
                  <div>
                        <p className="inline-block text-sm font-medium bg-clip-text bg-gradient-to-l from-blue-600 to-violet-500 text-transparent">
                            Fashinory:Connect.Create.Inspire 
                        </p>
                        <div className="mt-4 md:mb-12 max-w-2xl">
                            <h1 className="mb-4 font-semibold text-gray-800 text-4xl lg:text-5xl">
                                Join the future of Fashion Collaboration
                            </h1>
                            <p className="text-gray-600">
                               Create your portfolio, share your process, and connect with designers , brands , and agencires - all in one creative platform. built for the visionaries of 2025.
                            </p>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="lg:max-w-lg lg:mx-auto">
                        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-10 lg:p-12">
                            {showSignUp ? (
                                <SignUpForm onSwitch={() => setShowSignUp(false)} />
                            ) : (
                                <SignInForm onSwitch={() => setShowSignUp(true)} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;
