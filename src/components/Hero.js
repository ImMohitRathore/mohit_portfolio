import React from 'react';
import miviLogo from '../assets/image.png';
import hmdLogo from '../assets/HMD.png';
import adcomLogo from '../assets/adcom.png';
import costarLogo from '../assets/costor.webp';
import urbanLogo from '../assets/urban_tribe.png';
import goldenSandLogo from '../assets/goldensand-logo_6786a98f-8ed3-4d6a-8d61-0effc9477646_260x.avif';
import samsungLogo from '../assets/Samsung_idkTmfps1i_1.png';
const Hero = () => {
  const brands = [
    {
      name: 'SAMSUNG',
      logo: samsungLogo
    },
    {
      name: 'MIVI',
      logo: miviLogo
    },
    {
      name: 'HMD',
      logo: hmdLogo
    },
    {
      name: 'ADCOM',
      logo: adcomLogo
    },
    {
      name: 'Golden Sand',
      logo: goldenSandLogo
    },
    {
      name: 'COSTAR COSMOS',
      logo: costarLogo
    },
    {
      name: 'URBANN TRIBE',
      logo: urbanLogo
    },

  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center animate-fade-in">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/30 px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-green-300">Available for freelance projects</span>
        </div>

        <div className="animate-slide-up w-full">
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 text-white"
            style={{
              background: 'linear-gradient(to top left, rgba(0, 0, 0, 0.9) 0%, transparent 60%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textFillColor: 'transparent',
              position: 'relative'
            }}
          >
            <span style={{
              background: 'linear-gradient(to top left, rgba(255, 255, 255, 0.2) 0%, white 60%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Crafting Visual<br />Masterpieces
            </span>
          </h1>
          <p className="text-lg w-full md:text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Hi, I’m Mohit Sharma, a video editor and content creator.
            I love making  cinematic videos that truly connect with people.
            Whether it’s short-form content, YouTube videos, or brand edits, I put real passion into every project.
            Every frame matters, and I’m here to turn your ideas into something memorable.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a href="https://www.instagram.com/sharmaboy7210/reels/" target="_blank" rel="noopener noreferrer" className="glass-light px-8 py-4 rounded-xl inline-flex items-center gap-3 hover:bg-white/15 transition-all duration-300 group">
              <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black text-xs group-hover:scale-110 transition-transform">
                ▶
              </span>
              <span className="text-white font-medium">View Showreel</span>
            </a>

            <div className="glass-light px-6 py-4 rounded-xl inline-flex items-center gap-4 border border-white/10">
              <div className="flex items-center -space-x-3">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Client 1"
                  className="w-9 h-9 rounded-full border-2 border-gray-900 object-cover"
                />
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Client 2"
                  className="w-9 h-9 rounded-full border-2 border-gray-900 object-cover"
                />
                <img
                  src="https://randomuser.me/api/portraits/women/68.jpg"
                  alt="Client 3"
                  className="w-9 h-9 rounded-full border-2 border-gray-900 object-cover"
                />
              </div>
              <div className="text-left">
                <div className="text-xl font-bold text-white">50+</div>
                <div className="text-xs text-gray-400">Happy Clients</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Brands Section */}
        <div className="pt-16 border-t border-white/5 mt-20">
          <div className="text-xs text-gray-600 uppercase tracking-widest mb-8">
            Trusted by Brands
          </div>
          <div className="flex justify-center items-center gap-8 md:gap-12 flex-wrap opacity-70">
            {brands.map((brand, index) => (
              <div key={index} className="flex items-center gap-3 hover:opacity-100 transition-opacity">
                {brand.logo ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className={`object-contain filter brightness-0 invert ${brand.name === 'ADCOM' || brand.name === 'Golden Sand'
                      ? 'h-20 w-28'
                      : brand.name === 'COSTAR COSMOS'
                        ? 'h-20 w-40'
                        : brand.name === 'URBANN TRIBE'
                          ? 'h-20 w-36'
                          : 'h-10 w-24'
                      }`}
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-white/10"></div>
                )}
                {/* <span className="text-white font-semibold text-base">{brand.name}</span> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
