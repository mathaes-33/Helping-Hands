
import React, { useRef } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import BookingForm from './components/BookingForm';
import { EnvelopeIcon, PhoneIcon } from './components/IconComponents';

const App: React.FC = () => {
  const bookingFormRef = useRef<HTMLDivElement>(null);

  const handleScrollToBooking = () => {
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      <main className="flex-grow">
        <Hero onBookNowClick={handleScrollToBooking} />
        <About />
        <div ref={bookingFormRef}>
          <BookingForm />
        </div>
      </main>
      <footer className="text-center p-8 md:p-12 bg-slate-100 text-slate-600 border-t border-slate-200">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
            <div>
              <p className="font-bold text-lg text-slate-800">Helping Hanover</p>
              <p className="mt-2 text-sm">
                Your friendly, local delivery partner, dedicated to serving the Hanover community with care and a smile.
              </p>
            </div>
            <div className="md:pl-8">
              <p className="font-bold text-lg text-slate-800">Contact Us</p>
              <p className="mt-2 text-sm">Have questions? Feel free to reach out!</p>
              <div className="mt-4 space-y-2 flex flex-col items-center md:items-start">
                  <a href="mailto:Hanoverhelpers@gmail.com" className="flex items-center text-emerald-700 hover:text-emerald-800 hover:underline transition-colors">
                    <EnvelopeIcon className="h-5 w-5 mr-2" />
                    <span>Hanoverhelpers@gmail.com</span>
                  </a>
                  <a href="tel:+1-647-450-0225" className="flex items-center text-emerald-700 hover:text-emerald-800 hover:underline transition-colors">
                    <PhoneIcon className="h-5 w-5 mr-2" />
                    <span>+1 (647) 450-0225</span>
                  </a>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-300 text-center text-sm text-slate-500">
              <a href="#privacy-policy" className="hover:underline mx-4 transition-colors hover:text-slate-800">Privacy Policy</a>
              <span className="select-none">|</span>
              <a href="#terms-of-service" className="hover:underline mx-4 transition-colors hover:text-slate-800">Terms of Service</a>
              <p className="mt-4 text-xs">
                &copy; {new Date().getFullYear()} Helping Hanover. All rights reserved.
              </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
