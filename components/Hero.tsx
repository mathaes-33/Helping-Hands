
import React from 'react';

interface HeroProps {
  onBookNowClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onBookNowClick }) => {
  return (
    <section 
      className="relative bg-cover bg-center text-white h-[60vh] md:h-[70vh] flex items-center justify-center text-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=1740&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 p-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-4">
          Helping Hanover: Your Local Delivery Partner
        </h1>
        <p className="text-lg md:text-2xl font-light mb-8 max-w-3xl mx-auto">
          Personalized deliveries, right to your door. We're here to help.
        </p>
        <button
          onClick={onBookNowClick}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 shadow-lg"
        >
          Book a Delivery
        </button>
      </div>
    </section>
  );
};

export default Hero;
