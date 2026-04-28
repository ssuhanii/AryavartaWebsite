import React from "react";
import { Heart, Github, Mail, MapPin } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-morphism mt-20 border-t-2 border-temple-gold/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gradient">About Aryavarta</h3>
            <p className="text-text-dark/70 text-sm leading-relaxed">
              An interactive educational platform dedicated to exploring the
              rich cultural heritage and glorious history of Ancient India
              through engaging timelines, maps, and stories.
            </p>
            <div className="flex items-center space-x-2 text-text-dark/60 text-sm">
              <MapPin className="w-4 h-4" />
              <span>Celebrating Bharat's Legacy</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gradient">Explore</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/"
                  className="text-text-dark/70 hover:text-royal-saffron transition-colors text-sm"
                >
                  Historical Timeline
                </a>
              </li>
              <li>
                <a
                  href="/quiz"
                  className="text-text-dark/70 hover:text-royal-saffron transition-colors text-sm"
                >
                  Test Your Knowledge
                </a>
              </li>
              <li>
                <a
                  href="/storyline"
                  className="text-text-dark/70 hover:text-royal-saffron transition-colors text-sm"
                >
                  Watch Stories
                </a>
              </li>
              <li>
                <a
                  href="/sources"
                  className="text-text-dark/70 hover:text-royal-saffron transition-colors text-sm"
                >
                  Research Sources
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-gradient">Connect</h3>
            <div className="flex flex-col space-y-3">
              <a
                href="mailto:contact@aryavarta.com"
                className="flex items-center space-x-2 text-text-dark/70 hover:text-royal-saffron transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>contact@aryavarta.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-temple-gold/20 text-center">
          <p className="text-text-dark/60 text-sm flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>for preserving India's heritage</span>
          </p>
          <p className="text-text-dark/40 text-xs mt-2">
            © {currentYear} Aryavarta. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
