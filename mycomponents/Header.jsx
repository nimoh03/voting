'use client'
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trophy, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 backdrop-blur-md border-b" style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', borderColor: 'hsl(214.3, 31.8%, 91.4%)' }}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div 
              className="p-2 rounded-lg group-hover:scale-105 transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, hsl(45, 95%, 58%), hsl(42, 85%, 48%))',
                animation: 'pulse 2s infinite'
              }}
              onMouseEnter={(e) => {
                e.target.style.boxShadow = '0 0 0 4px hsla(45, 95%, 58%, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.boxShadow = 'none';
              }}
            >
              <Trophy className="h-6 w-6" style={{ color: 'hsl(220, 95%, 15%)' }} />
            </div>
            <span 
              className="text-xl font-bold bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, hsl(220, 85%, 25%) 0%, hsl(220, 95%, 15%) 50%, hsl(42, 85%, 48%) 100%)'
              }}
            >
              Nigerian Excellence Awards
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
              onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
            >
              Home
            </Link>
            <Link 
              href="/votenow" 
              className="font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
              onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
            >
              Vote Now
            </Link>
            <Link 
              href="/" 
              className="font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
              onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
            >
              Nominees
            </Link>
            <Link 
              href="/register" 
              className="font-medium transition-colors duration-200 hover:opacity-80"
              style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
              onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
              onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
            >
              Register
            </Link>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/dashboard">
              <Button 
                variant="outline" 
                size="sm"
                className="transition-colors duration-200"
              >
                Dashboard
              </Button>
            </Link>
            <Link href="/register">
              <Button 
                size="sm"
                className="transition-all duration-200 hover:scale-105"
                style={{
                  backgroundColor: 'hsl(45, 95%, 58%)',
                  color: 'hsl(220, 95%, 15%)',
                  border: 'none'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = 'hsl(42, 85%, 48%)';
                  e.target.style.boxShadow = '0 4px 12px hsla(45, 95%, 58%, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'hsl(45, 95%, 58%)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Join as Nominee
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 transition-colors duration-200"
            style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
            onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
            onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div 
            className="md:hidden py-4 border-t animate-in slide-in-from-top-2 duration-200"
            style={{ borderColor: 'hsl(214.3, 31.8%, 91.4%)' }}
          >
            <nav className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="font-medium px-2 py-1 transition-colors duration-200"
                style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/voting" 
                className="font-medium px-2 py-1 transition-colors duration-200"
                style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
                onClick={() => setIsMenuOpen(false)}
              >
                Vote Now
              </Link>
              <Link 
                href="/nominees" 
                className="font-medium px-2 py-1 transition-colors duration-200"
                style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
                onClick={() => setIsMenuOpen(false)}
              >
                Nominees
              </Link>
              <Link 
                href="/register" 
                className="font-medium px-2 py-1 transition-colors duration-200"
                style={{ color: 'hsl(222.2, 84%, 4.9%)' }}
                onMouseEnter={(e) => e.target.style.color = 'hsl(45, 95%, 58%)'}
                onMouseLeave={(e) => e.target.style.color = 'hsl(222.2, 84%, 4.9%)'}
                onClick={() => setIsMenuOpen(false)}
              >
                Register
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full transition-colors duration-200"
                  >
                    Dashboard
                  </Button>
                </Link>
                <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                  <Button 
                    size="sm" 
                    className="w-full transition-all duration-200 hover:scale-[1.02]"
                    style={{
                      backgroundColor: 'hsl(45, 95%, 58%)',
                      color: 'hsl(220, 95%, 15%)',
                      border: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = 'hsl(42, 85%, 48%)';
                      e.target.style.boxShadow = '0 4px 12px hsla(45, 95%, 58%, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'hsl(45, 95%, 58%)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    Join as Nominee
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;