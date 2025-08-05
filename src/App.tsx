import React from 'react';
import { Play, Star, TrendingUp, Users, Zap, Target, ArrowRight, CheckCircle, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="text-2xl font-bold text-black">COACH</div>
            </div>
            
            {/* Navigation and CTA Buttons - Moved Right */}
            <div className="flex items-center space-x-8">
              {/* Navigation */}
              <nav className="hidden md:flex space-x-6">
                <a href="#" className="text-black hover:text-gray-600 font-medium">About</a>
                <a href="#" className="text-black hover:text-gray-600 font-medium">Programs</a>
                <a href="#" className="text-black hover:text-gray-600 font-medium">Podcast</a>
                <a href="#" className="text-black hover:text-gray-600 font-medium">Blog</a>
                <a href="#" className="text-black hover:text-gray-600 font-medium">Success Stories</a>
              </nav>
              
              {/* CTA Buttons - Smaller Size */}
              <div className="flex space-x-3">
                <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold px-4 py-2 text-sm rounded transition-colors">
                  WATCH THE TRAINING
                </button>
                <button className="border-2 border-black text-black hover:bg-black hover:text-white font-bold px-4 py-2 text-sm rounded transition-colors">
                  BOOK A CALL
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-black mb-8 leading-tight">
            THE #1 IMPLEMENTATION PROGRAM FOR COACHES WHO WANT TO SCALE TO
            <span className="text-yellow-400"> 7-FIGURES</span> AND BEYOND
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-700 mb-12 max-w-4xl mx-auto">
            Without working more hours, hiring a huge team, or sacrificing your freedom.
          </p>
          
          {/* Video Placeholder */}
          <div className="relative mb-12 max-w-4xl mx-auto">
            <div className="bg-black rounded-lg aspect-video flex items-center justify-center">
              <div className="bg-yellow-400 rounded-full p-6 hover:bg-yellow-500 transition-colors cursor-pointer">
                <Play className="h-12 w-12 text-black fill-current" />
              </div>
            </div>
          </div>
          
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xl px-12 py-6 rounded-lg mb-16 transition-colors">
            WATCH THE FREE TRAINING NOW
          </button>
          
          {/* Social Proof Logos */}
          <div className="flex justify-center items-center space-x-8 md:space-x-12 opacity-60">
            <div className="text-2xl font-bold text-gray-500">FORBES</div>
            <div className="text-2xl font-bold text-gray-500">ENTREPRENEUR</div>
            <div className="text-2xl font-bold text-gray-500">INC.</div>
            <div className="text-2xl font-bold text-gray-500">BUSINESS</div>
            <div className="text-2xl font-bold text-gray-500">SUCCESS</div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-black mb-16">
            MOST COACHES ARE STUCK
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-red-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <TrendingUp className="h-10 w-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">Trading Time for Money</h3>
              <p className="text-gray-600 leading-relaxed">
                You're working harder and longer hours just to maintain your current income level, 
                with no clear path to scale without burning out completely.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Users className="h-10 w-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">Inconsistent Client Flow</h3>
              <p className="text-gray-600 leading-relaxed">
                You experience feast or famine cycles with unpredictable income, making it 
                impossible to plan for growth or feel financially secure.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-red-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Target className="h-10 w-10 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">Low-Value Programs</h3>
              <p className="text-gray-600 leading-relaxed">
                You're stuck selling low-ticket offers that require massive volume to generate 
                significant revenue, keeping you on the hamster wheel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-black mb-16">
            OUR PROGRAM HELPS YOU
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Zap className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">Sell High-Ticket Programs</h3>
              <p className="text-gray-600 leading-relaxed">
                Learn how to create and sell premium coaching programs worth $5K-$50K+ that 
                deliver massive transformation and allow you to work with fewer clients.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <Target className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">Attract Premium Clients</h3>
              <p className="text-gray-600 leading-relaxed">
                Build a predictable system that consistently attracts high-value clients who 
                are ready to invest in premium coaching and mentorship programs.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <TrendingUp className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-2xl font-bold text-black mb-4">Scale to 7-Figures</h3>
              <p className="text-gray-600 leading-relaxed">
                Implement proven systems and strategies that allow you to scale your coaching 
                business to multiple 7-figures without sacrificing your lifestyle.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Proven Path Section */}
      <section className="bg-black py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-white mb-16">
            THE PROVEN PATH
          </h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-8xl font-black text-yellow-400 mb-6">1</div>
              <h3 className="text-3xl font-bold text-white mb-6">ATTRACT</h3>
              <div className="bg-gray-800 rounded-lg p-8 mb-6">
                <div className="bg-yellow-400 h-32 rounded-lg flex items-center justify-center">
                  <Users className="h-16 w-16 text-black" />
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Build a powerful personal brand and marketing system that consistently attracts 
                high-value prospects who are ready to invest in premium coaching.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-8xl font-black text-yellow-400 mb-6">2</div>
              <h3 className="text-3xl font-bold text-white mb-6">CONVERT</h3>
              <div className="bg-gray-800 rounded-lg p-8 mb-6">
                <div className="bg-yellow-400 h-32 rounded-lg flex items-center justify-center">
                  <Target className="h-16 w-16 text-black" />
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Master the art of high-ticket sales conversations and enrollment processes 
                that convert prospects into premium clients at $10K+ price points.
              </p>
            </div>
            
            <div className="text-center">
              <div className="text-8xl font-black text-yellow-400 mb-6">3</div>
              <h3 className="text-3xl font-bold text-white mb-6">DELIVER</h3>
              <div className="bg-gray-800 rounded-lg p-8 mb-6">
                <div className="bg-yellow-400 h-32 rounded-lg flex items-center justify-center">
                  <Star className="h-16 w-16 text-black" />
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Create world-class coaching programs and delivery systems that produce 
                incredible results and turn clients into raving fans and referral sources.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-center text-black mb-16">
            SUCCESS STORIES FROM COACHES JUST LIKE YOU
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Sarah Johnson", result: "$250K in 6 months" },
              { name: "Mike Chen", result: "$100K in 90 days" },
              { name: "Lisa Rodriguez", result: "$500K first year" },
              { name: "David Thompson", result: "$1M milestone reached" },
              { name: "Amanda White", result: "$300K in 4 months" },
              { name: "James Miller", result: "$150K in 2 months" },
              { name: "Rachel Davis", result: "$400K breakthrough" },
              { name: "Tom Wilson", result: "$750K in 8 months" }
            ].map((story, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="relative mb-4">
                  <div className="bg-gray-200 aspect-video rounded-lg flex items-center justify-center">
                    <div className="bg-yellow-400 rounded-full p-3">
                      <Play className="h-6 w-6 text-black fill-current" />
                    </div>
                  </div>
                </div>
                <h4 className="font-bold text-black mb-2">{story.name}</h4>
                <p className="text-yellow-600 font-bold text-lg">{story.result}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-black mb-8">
                READY TO SCALE TO 7-FIGURES?
              </h2>
              
              <p className="text-xl text-gray-700 mb-8">
                Watch our free training and discover the exact system that's helped over 1,000 
                coaches scale their businesses to multiple 7-figures.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700">The 3-step scaling system that works in any niche</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700">How to create $25K+ coaching programs</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700">The secret to attracting premium clients</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-green-500 mr-3" />
                  <span className="text-gray-700">Real case studies from 7-figure coaches</span>
                </div>
              </div>
              
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-black text-xl px-12 py-6 rounded-lg transition-colors">
                WATCH THE FREE TRAINING NOW
              </button>
            </div>
            
            <div className="bg-gray-200 rounded-lg aspect-video flex items-center justify-center">
              <div className="bg-yellow-400 rounded-full p-8">
                <Play className="h-16 w-16 text-black fill-current" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Our Story</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Careers</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Programs</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Coaching Certification</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Business Mastermind</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">1-on-1 Mentoring</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Group Coaching</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Disclaimer</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Refund Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold text-lg mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <Facebook className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
                <Twitter className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
                <Instagram className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
                <Linkedin className="h-6 w-6 text-gray-300 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">© 2024 Million Dollar Coach. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;