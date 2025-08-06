import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Star, 
  TrendingUp, 
  Users, 
  Zap, 
  Target, 
  CheckCircle, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Menu, 
  X,
  Download,
  Heart,
  Shield,
  BookOpen,
  Mic,
  FileText,
  ArrowRight
} from 'lucide-react';

// Types
interface Testimonial {
  name: string;
  role: string;
  location: string;
  quote: string;
}

interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface MythBuster {
  myth: string;
  truth: string;
}

// Data
const navigationItems = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#programs', label: 'Programs' },
  { href: '#blog', label: 'Blog' },
  { href: '#success-stories', label: 'Success Stories' }
];

const testimonials: Testimonial[] = [
  {
    name: "Garima S.",
    role: "Software Engineer",
    location: "Gurugram",
    quote: "Page 2's body-scan exercise showed me the exact second my 'yes' anxiety starts. Last week I used the mirror script to decline weekend overtime—no panic, no guilt."
  },
  {
    name: "Saloni R.",
    role: "HR Manager",
    location: "Mumbai",
    quote: "The guilt-narrative worksheet made me realise I'm still chasing school-teacher approval at 35. Naming it broke the spell; my first 'no' felt like oxygen."
  },
  {
    name: "Nupur P.",
    role: "Junior Advocate",
    location: "Delhi High Court",
    quote: "Short, science-backed, and India-specific. I forwarded the kit to every woman in chambers; even the seniors said 'We wish we had this 20 years ago.'"
  },
  {
    name: "Ayesha K.",
    role: "Product Designer",
    location: "Bengaluru",
    quote: "Practising micro-nos—'No, I'm good with water'—trained my nervous system. When a client pushed scope creep, my boundary was steady and kind, not shaky."
  },
  {
    name: "Meghna D.",
    role: "Social Sector Founder",
    location: "Kolkata",
    quote: "Linking every no to a yes for myself ('Yes, I get an early bedtime') rewired my brain. My team now sees me rested—and respects the boundary."
  },
  {
    name: "Shivani & Pooja",
    role: "Co-parents",
    location: "Pune",
    quote: "We rehearsed scripts together. Saying no to family expectations felt radical, but the 'sister rehearsal' tool turned fear into teamwork."
  },
  {
    name: "Riya J.",
    role: "First-Gen MBA Student",
    location: "Indore",
    quote: "I used to apologise for taking study breaks. The kit's reflection log showed me my yes-patterns; now I choose them, I don't default to them."
  }
];

const benefits: Benefit[] = [
  {
    title: "Notice the NO",
    description: "Locate the first body signal—jaw, chest, gut—before the auto-yes slips out.",
    icon: <Target className="h-8 w-8" />
  },
  {
    title: "Unmask Guilt Scripts",
    description: "Write the thought ('I'll look rude') so it loses power over you.",
    icon: <FileText className="h-8 w-8" />
  },
  {
    title: "Practise Micro-Nos",
    description: "Safe refusals like 'No more chai, thanks' retrain your nervous system for bigger boundaries.",
    icon: <Mic className="h-8 w-8" />
  },
  {
    title: "Anchor a Yes to Yourself",
    description: "Pair each external no with an internal yes ('Yes, I rest tonight')—turning refusal into self-care.",
    icon: <Heart className="h-8 w-8" />
  },
  {
    title: "Mirror & Sister Rehearsals",
    description: "Hear your voice steady, feel support, and carry that courage into real rooms.",
    icon: <Users className="h-8 w-8" />
  },
  {
    title: "Reflect After Every Yes",
    description: "Two-minute log sharpens future clarity—no perfection required, just honesty.",
    icon: <BookOpen className="h-8 w-8" />
  }
];

const mythBusters: MythBuster[] = [
  {
    myth: "Nice girls don't refuse.",
    truth: "A firm NO keeps my kindness honest, not obligatory."
  },
  {
    myth: "Boundaries hurt relationships.",
    truth: "Clear edges build trust; fog breeds resentment."
  },
  {
    myth: "Confidence must come first.",
    truth: "Practice grows confidence; action rewires belief."
  },
  {
    myth: "One yes won't hurt.",
    truth: "Every yes spends tomorrow's energy—choose with care."
  }
];

function App(): JSX.Element {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [activeMyth, setActiveMyth] = useState<number | null>(null);

  // Load Calendly script
  useEffect(() => {
    // Load Calendly CSS
    const link = document.createElement('link');
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Load Calendly JS
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.head.appendChild(script);

    // Add custom CSS to prevent horizontal scroll
    const style = document.createElement('style');
    style.textContent = `
      .calendly-popup-content {
        max-width: 100vw !important;
        max-height: 100vh !important;
        overflow: hidden !important;
        width: 100% !important;
      }
      .calendly-inline-widget {
        max-width: 100% !important;
        overflow: hidden !important;
        width: 100% !important;
      }
      body.calendly-open {
        overflow: hidden !important;
        padding-right: 0 !important;
        overflow-x: hidden !important;
      }
      .calendly-popup-content iframe {
        max-width: 100% !important;
        width: 100% !important;
        overflow: hidden !important;
      }
      html, body {
        overflow-x: hidden !important;
      }
    `;
    document.head.appendChild(style);

    return () => {
      // Cleanup
      document.head.removeChild(link);
      document.head.removeChild(script);
      document.head.removeChild(style);
    };
  }, []);

  // Calendly popup function
  const openCalendly = (): void => {
    if ((window as any).Calendly) {
      // Create a modal overlay
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      `;
      
      // Create Calendly container
      const calendlyContainer = document.createElement('div');
      calendlyContainer.style.cssText = `
        width: 90%;
        height: 90%;
        max-width: 600px;
        max-height: 700px;
        background: white;
        border-radius: 10px;
        overflow: hidden;
        position: relative;
      `;
      
      // Add close button
      const closeButton = document.createElement('button');
      closeButton.innerHTML = '×';
      closeButton.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: #333;
        color: white;
        border: none;
        border-radius: 50%;
        width: 30px;
        height: 30px;
        font-size: 20px;
        cursor: pointer;
        z-index: 10000;
      `;
      
      closeButton.onclick = () => {
        document.body.removeChild(overlay);
        document.body.style.overflow = 'auto';
      };
      
      calendlyContainer.appendChild(closeButton);
      overlay.appendChild(calendlyContainer);
      document.body.appendChild(overlay);
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Initialize Calendly
      (window as any).Calendly.initInlineWidget({
        url: 'https://calendly.com/spaceuppsocial/30min',
        parentElement: calendlyContainer
      });
    }
  };

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ===== HEADER SECTION ===== */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-28">
            {/* Logo */}
            <div className="flex-shrink-0 -ml-20">
              <img 
                src="/Instagram post - 103[1].png" 
                alt="SpaceUpp Logo" 
                className="w-40 h-auto"
              />
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-10 ml-16">
              {navigationItems.map((item) => (
                <a 
                  key={item.href}
                  href={item.href} 
                  className="text-black hover:text-yellow-600 font-bold text-sm uppercase tracking-wider transition-colors duration-300 relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>
            
                         {/* Desktop CTA Buttons */}
             <div className="hidden md:flex items-center space-x-6 justify-end pr-0 -mr-32">
               <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-3 text-sm rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg border-2 border-yellow-300">
                 Watch Training
               </button>
               <button 
                 onClick={openCalendly}
                 className="bg-white hover:bg-gray-50 text-black font-bold px-8 py-3 text-sm rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg border-2 border-black cursor-pointer"
               >
                 Book a Call
               </button>
             </div>

            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-black" />
              ) : (
                <Menu className="h-6 w-6 text-black" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-gray-200 bg-white">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigationItems.map((item) => (
                  <a 
                    key={item.href}
                    href={item.href} 
                    className="block px-3 py-2 text-black hover:text-yellow-600 font-semibold text-sm uppercase tracking-wide"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-4 space-y-2">
                  <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-6 py-4 text-sm rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mb-2">
                    Watch Training
                  </button>
                  <button 
                    onClick={openCalendly}
                    className="w-full bg-white hover:bg-gray-50 text-black font-bold px-6 py-4 text-sm rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border-2 border-black cursor-pointer"
                  >
                    Book a Call
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

             {/* ===== HERO SECTION ===== */}
       <section className="bg-gradient-to-br from-white to-gray-50 py-20 lg:py-28">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <div className="max-w-6xl mx-auto">
             <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-black mb-10 leading-tight">
               Say a Clear, Guilt-Free NO in
               <span className="text-yellow-400 block md:inline"> 7 Body-Wise Steps</span>
             </h1>
            
                         <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-5xl mx-auto leading-relaxed font-medium">
               Instant PDF + 5-minute audio scan to calm your nerves and protect your boundaries—starting today.
             </p>
             
             <p className="text-lg text-gray-600 mb-12 max-w-4xl mx-auto font-medium">
               Built for women, queer, and gender-diverse professionals in India
             </p>
            
                         <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xl px-16 py-8 rounded-2xl mb-10 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl flex items-center mx-auto border-2 border-yellow-300">
               <Download className="h-6 w-6 mr-3" />
               Download the Free Starter Kit
             </button>
            
            <p className="text-sm text-gray-500">
              Zero cost. Zero spam. Your email stays private.
            </p>
          </div>
        </div>
      </section>

             {/* ===== CREDIBILITY SECTION ===== */}
       <section className="bg-white py-20">
         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-black text-black mb-8">
               Created by Dr Deepa & the feminist team at SpaceUpp
             </h2>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 text-base text-gray-600 mb-6">
              <span>14 years of gender-justice work</span>
              <span>•</span>
              <span>2,400+ participants</span>
              <span>•</span>
              <span>Featured in HR Katha & People Matters</span>
            </div>
                         <blockquote className="text-lg text-gray-700 italic max-w-4xl mx-auto leading-relaxed">
               "We've helped women move from jaw-clenching yeses to unapologetic nos. This kit distils our most effective somatic tools into one quick resource."
               <footer className="text-base font-bold text-yellow-600 mt-4">— Dr Deepa Rajagopal</footer>
             </blockquote>
          </div>
          
                     <div className="text-center">
             <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg border border-yellow-300">
               I want the book
             </button>
           </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-6">
              Voices That Echo Your Own
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                <div className="mb-4">
                  <h4 className="font-bold text-black text-base mb-1">{testimonial.name}</h4>
                  <p className="text-yellow-600 font-semibold text-sm">{testimonial.role}</p>
                  <p className="text-gray-500 text-xs">{testimonial.location}</p>
                </div>
                <blockquote className="text-gray-700 leading-relaxed italic text-sm">
                  "{testimonial.quote}"
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BENEFITS SECTION ===== */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-6">
              What You'll Feel & Do
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-lg p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:scale-105 text-yellow-600">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-black mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-lg p-6 max-w-2xl mx-auto">
              <h3 className="text-lg font-bold text-black mb-3">Quick Win</h3>
              <p className="text-gray-700 text-sm">
                Complete the 5-Minute Body Scan on page 3 and feel tension drop instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MYTH BUSTERS SECTION ===== */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-6">
              Flip the Script
            </h2>
            <p className="text-base text-gray-600 max-w-3xl mx-auto">
              Hover / tap each myth to reveal its liberation lens
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {mythBusters.map((mythBuster, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg"
                onMouseEnter={() => setActiveMyth(index)}
                onMouseLeave={() => setActiveMyth(null)}
              >
                <div className="mb-4">
                  <h3 className="text-base font-bold text-gray-600 mb-3">"{mythBuster.myth}"</h3>
                  <ArrowRight className="h-5 w-5 text-yellow-600 mx-auto mb-3" />
                  <p className={`text-sm font-semibold transition-all duration-300 ${
                    activeMyth === index ? 'text-yellow-600' : 'text-gray-400'
                  }`}>
                    {mythBuster.truth}
                  </p>
                </div>
                <p className="text-xs text-gray-500 italic">
                  Feel each shift settle in your body; notice how space expands when stories change.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LETTER SECTION ===== */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-black text-black mb-6">
              A Letter from Dr Deepa
            </h2>
          </div>
          
          <div className="bg-gradient-to-br from-yellow-50 to-gray-50 rounded-lg p-8 shadow-md">
            <div className="prose prose-sm max-w-none">
              <p className="text-lg text-gray-700 mb-6">
                Dear Sister-in-Progress,
              </p>
              
              <p className="text-base text-gray-700 mb-4">
                I know the storm inside you—the tight jaw, racing heart, and that childhood echo of "be nice." For 14 years I've sat with women, queer folks, and first-gen trailblazers who carry this same storm. What I learned is simple: your body feels the boundary before your mouth speaks it.
              </p>
              
              <p className="text-base text-gray-700 mb-4">
                That truth birthed the Nervous-System Starter Kit. These seven somatic practices, plus a short audio scan, come from clinical rooms and boardrooms where I've watched them calm the surge and steady the voice. Use them like this:
              </p>
              
              <ul className="text-base text-gray-700 mb-6 space-y-1">
                <li>• Read once—know the landscape.</li>
                <li>• Practise one exercise today—start with the body scan.</li>
                <li>• Pair up with a sister—rehearse and laugh together.</li>
                <li>• Log every yes/no for a week—watch your clarity rise.</li>
              </ul>
              
              <p className="text-base text-gray-700 mb-6">
                In a world that profits from your exhaustion, every guilt-free NO is an act of liberation. Let's practise together.
              </p>
              
              <p className="text-base text-gray-700 mb-3">
                In solidarity and power,
              </p>
              
              <p className="text-lg font-bold text-yellow-600">
                Dr Deepa Rajagopal
              </p>
              <p className="text-sm text-gray-600">
                Founder, SpaceUpp
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA SECTION ===== */}
      <section className="bg-gradient-to-br from-white to-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-black mb-6">
            Claim Your Kit
          </h2>
          
          <p className="text-base text-gray-700 mb-8 leading-relaxed">
            Ready to turn silent tension into steady boundaries? Download the Nervous-System Starter Kit now and practise your first confident NO within ten minutes.
          </p>
          
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold text-base px-8 py-4 rounded-lg mb-6 transition-all duration-300 transform hover:scale-105 shadow-md flex items-center mx-auto">
            <Download className="h-5 w-5 mr-2" />
            YES, I'M TAKING MY POWER BACK
          </button>
          
          <p className="text-xs text-gray-500">
            Instant PDF + 5-min audio · Bonus Reflection Tracker for the first 500 downloads · Your data stays private.
          </p>
        </div>
      </section>

      {/* ===== FOOTER SECTION ===== */}
      <footer className="bg-gradient-to-br from-black to-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            {/* SpaceUpp Column */}
            <div>
              <h4 className="text-white font-bold text-xl mb-6">SpaceUpp</h4>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Transforming workplaces and empowering individuals to create inclusive environments where everyone can thrive and reach their full potential.
              </p>
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-purple-400 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-400 text-sm">Chennai, India</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-purple-400 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <span className="text-gray-400 text-sm">+91 999999990</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-purple-400 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <span className="text-gray-400 text-sm">hello@spaceUpp.in</span>
                </div>
              </div>
            </div>
            
            {/* Quick Links Column 1 */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                Quick Links
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">PoSH Compliance & Training</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Leadership Development</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Inclusive HR Policy Design</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Workplace Safety & Protection</a></li>
              </ul>
            </div>
            
            {/* Quick Links Column 2 */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                Quick Links
              </h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">DEI Audits & Strategy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Personal Empowerment Programs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">LGBTQIA+ & Gender Expansive Inclusion</a></li>
              </ul>
            </div>
            
            {/* Connect With Us Column */}
            <div>
              <h4 className="text-white font-bold text-lg mb-6 flex items-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full mr-2"></div>
                Connect With Us
              </h4>
              <div className="flex space-x-3 mb-6">
                <a href="#" className="w-10 h-10 bg-purple-400 rounded-lg flex items-center justify-center hover:bg-purple-500 transition-colors duration-200">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-purple-400 rounded-lg flex items-center justify-center hover:bg-purple-500 transition-colors duration-200">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-purple-400 rounded-lg flex items-center justify-center hover:bg-purple-500 transition-colors duration-200">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Terms & Conditions</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Cancellation Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-200 text-sm">Safety Guidelines</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center text-gray-400 text-sm mb-4 md:mb-0">
              <span>© 2025 SpaceUpp DEIJ.</span>
              <svg className="w-4 h-4 text-purple-400 mx-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>All Rights Reserved</span>
            </div>
            <div className="text-pink-400 font-semibold text-sm">
              Reclaiming Power. Transforming Workplaces.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;