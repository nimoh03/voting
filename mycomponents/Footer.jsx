"use client"
import Link from "next/link";
import { Trophy, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer 
      className="text-white mt-20"
      style={{ backgroundColor: 'hsl(220, 95%, 15%)' }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div 
                className="p-2 rounded-lg"
                style={{
                  background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))'
                }}
              >
                <Trophy className="h-6 w-6" style={{ color: 'hsl(220, 95%, 15%)' }} />
              </div>
              <span className="text-lg font-bold">Nigerian Excellence Awards</span>
            </div>
            <p className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              Celebrating outstanding achievements and recognizing excellence across various fields in Nigeria.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 
              className="font-semibold mb-4"
              style={{ color: 'hsl(45, 95%, 58%)' }}
            >
              Quick Links
            </h3>
            <div className="space-y-2">
              <Link 
                href="/" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                Home
              </Link>
              <Link 
                href="/voting" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                Vote Now
              </Link>
              <Link 
                href="/nominees" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                View Nominees
              </Link>
              <Link 
                href="/register" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                Register as Nominee
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 
              className="font-semibold mb-4"
              style={{ color: 'hsl(45, 95%, 58%)' }}
            >
              Support
            </h3>
            <div className="space-y-2">
              <Link 
                href="/faq" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                FAQ
              </Link>
              <Link 
                href="/help" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                Help Center
              </Link>
              <Link 
                href="/contact" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                Contact Us
              </Link>
              <Link 
                href="/terms" 
                className="block text-sm transition-colors duration-200"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.8)'}
              >
                Terms & Conditions
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 
              className="font-semibold mb-4"
              style={{ color: 'hsl(45, 95%, 58%)' }}
            >
              Contact Info
            </h3>
            <div className="space-y-3">
              <div 
                className="flex items-center space-x-2 text-sm"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
              >
                <Mail className="h-4 w-4" />
                <span>info@nigerianexcellence.com</span>
              </div>
              <div 
                className="flex items-center space-x-2 text-sm"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
              >
                <Phone className="h-4 w-4" />
                <span>+234 803 123 4567</span>
              </div>
              <div 
                className="flex items-center space-x-2 text-sm"
                style={{ color: 'rgba(255, 255, 255, 0.8)' }}
              >
                <MapPin className="h-4 w-4" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="mt-8 pt-8 flex flex-col md:flex-row justify-between items-center"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}
        >
          <p 
            className="text-sm"
            style={{ color: 'rgba(255, 255, 255, 0.6)' }}
          >
            © 2024 Nigerian Excellence Awards. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link 
              href="/privacy" 
              className="text-sm transition-colors duration-200"
              style={{ color: 'rgba(255, 255, 255, 0.6)' }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              Privacy Policy
            </Link>
            <Link 
              href="/terms" 
              className="text-sm transition-colors duration-200"
              style={{ color: 'rgba(255, 255, 255, 0.6)' }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(255, 255, 255, 0.6)'}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;