import React from 'react';
import { Calendar } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-border py-12 mt-auto">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="text-primary" size={24} />
            <span className="text-lg font-bold tracking-tight text-primary">CEMS</span>
          </div>
          <p className="text-text-muted max-w-sm">
            College Event Management System (CEMS) is a centralized platform for discovering, registering, and managing college events with ease.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary">About Us</a></li>
            <li><a href="#" className="hover:text-primary">Events</a></li>
            <li><a href="#" className="hover:text-primary">Gallery</a></li>
            <li><a href="#" className="hover:text-primary">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-text-muted">
            <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary">Help Center</a></li>
          </ul>
        </div>
      </div>
      <div className="container mt-12 pt-8 border-t border-border text-center text-sm text-text-muted">
        <p>&copy; {new Date().getFullYear()} CEMS – College Event Management System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
