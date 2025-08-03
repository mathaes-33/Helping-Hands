
import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center transition-shadow duration-300 hover:shadow-lg rounded-xl py-8">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
          Your Friendly Neighbourhood Helpers
        </h2>
        <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-3xl mx-auto">
          Helping Hanover is a local service born from a simple idea: to make life a little easier for our elderly neighbours. We understand that sometimes, getting out for everyday errands can be a challenge. That's where we come in.
        </p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 text-left">
            <div className="p-6 bg-slate-50 rounded-lg">
                <h3 className="text-xl font-bold text-emerald-700 mb-2">Our Mission</h3>
                <p className="text-slate-600 leading-relaxed">
                    Think of us as a trusted friend or family member you can call on. We handle every request with care, respect, and a personal touch. Our mission is to provide a reliable, friendly, and trustworthy service that supports the well-being of our Hanover community.
                </p>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg">
                <h3 className="text-xl font-bold text-emerald-700 mb-2">What We Do</h3>
                <p className="text-slate-600 leading-relaxed">
                    From picking up your weekly groceries and prescriptions to handling dry cleaning runs, we take care of the small tasks so you can focus on what matters most. We pride ourselves on clear communication and a service you can depend on.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default About;
