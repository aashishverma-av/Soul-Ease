
import React, { useState, useEffect, useRef } from 'react';
import { SERVICES } from './constants';
import { Service, ServiceType } from './types';
import Button from './components/Button';
import AIChatDemo from './components/AIChatDemo';

const App: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeSession, setActiveSession] = useState<Service | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  // Using number instead of NodeJS.Timeout for browser environment compatibility
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (activeSession && timeLeft > 0) {
      // Explicitly using window.setInterval to ensure return type is a number
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && activeSession) {
      handleEndSession();
    }

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [activeSession, timeLeft]);

  const handleStartSession = (service: Service) => {
    setSelectedService(null);
    if (service.type === ServiceType.AI_CHAT) {
      document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    setActiveSession(service);
    setTimeLeft((service.durationMinutes || 0) * 60);
  };

  const handleEndSession = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    setActiveSession(null);
    setTimeLeft(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-soft-gradient text-gray-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
          <span className="text-xl font-bold text-teal-900">SoulEase</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <a href="#services" className="hover:text-teal-600 transition-colors">Services</a>
          <a href="#demo" className="hover:text-teal-600 transition-colors">AI Demo</a>
          <a href="#about" className="hover:text-teal-600 transition-colors">How it works</a>
        </div>
        <Button variant="outline" className="text-sm">Login</Button>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <h1 className="serif text-5xl md:text-7xl font-bold text-teal-950 mb-6 leading-tight fade-in">
          You don't have to carry it <br /> 
          <span className="italic text-teal-700">all alone.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10 fade-in [animation-delay:0.2s]">
          Safe, confidential, and empathetic support at your fingertips. Choose the medium that feels most comfortable for you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in [animation-delay:0.4s]">
          <Button onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}>
            Explore Services
          </Button>
          <Button variant="secondary" onClick={() => document.getElementById('demo')?.scrollIntoView({behavior: 'smooth'})}>
            Try Free AI Chat
          </Button>
        </div>
      </header>

      {/* Pricing/Services Section */}
      <section id="services" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="serif text-4xl font-bold text-teal-950 mb-4">Choose Your Support Path</h2>
            <p className="text-gray-600">Tailored sessions designed for your comfort and emotional well-being.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id}
                className="group p-8 rounded-3xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col"
              >
                <div className="text-4xl mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold text-teal-950 mb-2">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed flex-grow">
                  {service.description}
                </p>
                <div className="mt-auto">
                  <div className="text-2xl font-bold text-teal-700 mb-6">
                    {service.price === 0 ? 'FREE' : `Rs. ${service.price}`}
                    <span className="text-sm text-gray-400 font-normal"> / session</span>
                  </div>
                  <Button 
                    className="w-full" 
                    variant={service.price === 0 ? 'secondary' : 'primary'}
                    onClick={() => setSelectedService(service)}
                  >
                    {service.price === 0 ? 'Start Chatting' : 'Book Now'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Demo Section */}
      <section id="demo" className="py-24 bg-teal-50/30">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-teal-600 font-semibold tracking-wider uppercase text-xs">Immediate Relief</span>
            <h2 className="serif text-4xl md:text-5xl font-bold text-teal-950 mt-4 mb-6">
              Need to talk right now? <br /> Our AI is listening.
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Experience a glimpse of our empathetic approach. Our AI companion is trained to provide validating, non-judgmental support whenever you need it. For deep therapeutic work, we recommend our human-led sessions.
            </p>
            <ul className="space-y-4 mb-10">
              {[
                "Available 24/7",
                "Completely Anonymous",
                "Instant Responses",
                "Safe & Supportive Environment"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                  <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-200/50 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl -z-10"></div>
            <AIChatDemo />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="serif text-4xl font-bold text-teal-950">Stories of Support</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "The voice call session helped me pull through a very dark evening. Hearing another human care made all the difference.",
                author: "Ananya, 24",
                location: "Mumbai"
              },
              {
                text: "Sometimes I just need to vent via text without being judged. SoulEase is my go-to safe space.",
                author: "Rohit, 31",
                location: "Delhi"
              },
              {
                text: "The video call felt so personal. It was like talking to a wise friend who truly understands empathy.",
                author: "Sneha, 28",
                location: "Bangalore"
              }
            ].map((t, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 italic text-gray-700">
                <p className="mb-6">"{t.text}"</p>
                <div className="not-italic">
                  <div className="font-bold text-teal-900">{t.author}</div>
                  <div className="text-xs text-gray-500">{t.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-teal-900 font-bold text-xl">S</div>
                <span className="text-2xl font-bold">SoulEase</span>
              </div>
              <p className="text-teal-100 max-w-sm">
                Empowering individuals through compassionate listening and accessible emotional support.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-teal-200 text-sm">
                <li>How it Works</li>
                <li>Join as Listener</li>
                <li>Success Stories</li>
                <li>Safety Standards</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-teal-200 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Contact Us</li>
                <li>Crisis Help</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-teal-800 text-center text-teal-400 text-xs">
            <p className="mb-2">&copy; 2024 SoulEase. All rights reserved.</p>
            <p className="max-w-xl mx-auto opacity-75">
              Disclaimer: SoulEase is not a medical provider. If you are experiencing a mental health emergency, please contact your local emergency services or a crisis hotline immediately.
            </p>
          </div>
        </div>
      </footer>

      {/* Simple Booking Modal (Mock) */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-2xl font-bold text-teal-900 mb-4">Confirm Booking</h3>
            <p className="text-gray-600 mb-6">
              You are about to book a <span className="font-semibold text-teal-700">{selectedService.title}</span> session.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl mb-6 flex justify-between items-center">
              <span className="text-sm font-medium">Total Amount</span>
              <span className="text-lg font-bold text-teal-900">
                Rs. {selectedService.price}
              </span>
            </div>
            <div className="flex gap-4">
              <Button className="flex-1" onClick={() => handleStartSession(selectedService)}>Proceed to Pay</Button>
              <Button variant="outline" onClick={() => setSelectedService(null)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}

      {/* Active Session Overlay */}
      {activeSession && (
        <div className="fixed inset-0 z-[110] bg-teal-950 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
          <div className="absolute top-8 left-8 flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center text-white font-bold text-xl">S</div>
            <span className="text-xl font-bold text-white">SoulEase Session</span>
          </div>

          <div className="flex flex-col items-center max-w-2xl w-full">
            {/* Countdown Timer */}
            <div className="mb-12 text-center">
              <div className="text-white/60 text-sm font-medium uppercase tracking-[0.2em] mb-2">Session Remaining</div>
              <div className={`serif text-7xl md:text-8xl font-bold font-mono tracking-tighter ${timeLeft < 60 ? 'text-orange-400' : 'text-white'}`}>
                {formatTime(timeLeft)}
              </div>
            </div>

            {/* Session Interface Simulation */}
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center shadow-2xl">
              {activeSession.type === ServiceType.VIDEO ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center text-white">
                  <div className="w-32 h-32 rounded-full bg-teal-500/20 border border-teal-500/50 flex items-center justify-center mb-6 animate-pulse">
                    <span className="text-5xl">👤</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Dr. Sarah Thompson</h3>
                  <p className="text-white/60 text-sm">Establishing encrypted connection...</p>
                  
                  {/* Mock Video Feed indicator */}
                  <div className="absolute bottom-4 right-4 w-40 aspect-video rounded-xl bg-gray-900 border border-white/20 overflow-hidden">
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-xs text-white/40 italic">You</div>
                  </div>
                </div>
              ) : activeSession.type === ServiceType.CALL ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center text-white">
                   <div className="w-32 h-32 rounded-full bg-teal-500/20 border border-teal-500/50 flex items-center justify-center mb-6">
                    <span className="text-5xl">🎙️</span>
                  </div>
                  <h3 className="text-2xl font-semibold mb-2">Listener Marcus</h3>
                  <p className="text-white/60 text-sm">Voice only session active</p>
                  
                  <div className="mt-8 flex gap-2">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="w-1.5 bg-teal-400 rounded-full animate-bounce" style={{ height: `${20 + Math.random() * 40}px`, animationDelay: `${i * 0.1}s` }}></div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center text-white">
                  <div className="text-4xl mb-4">💬</div>
                  <h3 className="text-xl font-semibold">Text Session Active</h3>
                  <p className="text-white/60">Professional text support is ready.</p>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="mt-12 flex items-center gap-8">
              <button className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
              </button>
              <button 
                onClick={handleEndSession}
                className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-500/40 transition-all active:scale-90"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <button className="w-16 h-16 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              </button>
            </div>
            <p className="mt-8 text-white/40 text-xs text-center max-w-sm">
              Your session is private and end-to-end encrypted. We prioritize your confidentiality.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
