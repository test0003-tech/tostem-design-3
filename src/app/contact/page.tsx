'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const offices = [
  {
    city: 'Manesar',
    company: 'LIXIL WINDOW SYSTEMS PRIVATE LIMITED',
    detail: 'LIXIL WINDOWS SYSTEM OFFICE AND TOSTEM STUDIO',
    address: 'Plot No. 75, Sector 8, IMT Manesar, Gurgaon, Haryana 122050',
    phone: '18001036855 (Toll Free Number)',
    email: 'support.lwsindia@lixil.com',
  },
  {
    city: 'Mumbai',
    company: 'LIXIL WINDOW SYSTEMS PRIVATE LIMITED',
    detail: 'TOSTEM STUDIO',
    address: 'Nyay Sagar, Plot No. F. S. NO. 341, CTS NO. 1272, 29, Jagat Vidya Marg, MIG Colony, Bandra East, Mumbai, Maharashtra 400051',
    phone: '18001036855 (Toll Free Number)',
    email: 'support.lwsindia@lixil.com',
  },
];

const indianStates = [
  'Bihar', 'Uttar Pradesh', 'Punjab', 'Rajasthan', 'Jharkhand', 'Assam', 'Odisha',
  'West Bengal', 'Himachal Pradesh', 'Haryana', 'Meghalaya', 'Delhi', 'Maharashtra',
  'Gujarat', 'Karnataka', 'Kerala', 'Tamil Nadu', 'Telangana', 'Andhra Pradesh',
  'Madhya Pradesh', 'Chhattisgarh', 'Goa', 'Chandigarh',
];

export default function ContactPage() {
  const [activeOffice, setActiveOffice] = useState(0);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-[#f5f5f5] py-3 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-500 hover:text-[#c41230] transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="text-[#1a1a2e] font-medium">Contact</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mb-8">Contact Us</h1>

        {/* Office Cards */}
        <div className="mb-12">
          <div className="flex gap-4 mb-6">
            {offices.map((office, idx) => (
              <button
                key={idx}
                onClick={() => setActiveOffice(idx)}
                className={`px-6 py-3 text-sm font-medium transition-colors ${
                  activeOffice === idx
                    ? 'bg-[#1a1a2e] text-white'
                    : 'bg-[#f5f5f5] text-[#1a1a2e] hover:bg-gray-200'
                }`}
              >
                {office.city}
              </button>
            ))}
          </div>

          <div className="bg-white border border-gray-200 p-8 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">Get in Touch with us</h3>
            <p className="font-semibold text-[#1a1a2e] mb-1">{offices[activeOffice].company}</p>
            <p className="text-sm text-gray-600 mb-4">{offices[activeOffice].detail}</p>
            <p className="text-gray-600 mb-4">{offices[activeOffice].address}</p>
            <div className="space-y-2">
              <a href={`tel:${offices[activeOffice].phone.split(' ')[0]}`} className="flex items-center gap-2 text-gray-600 hover:text-[#c41230] transition-colors">
                <Phone className="w-4 h-4" />
                {offices[activeOffice].phone}
              </a>
              <a href={`mailto:${offices[activeOffice].email}`} className="flex items-center gap-2 text-gray-600 hover:text-[#c41230] transition-colors">
                <Mail className="w-4 h-4" />
                {offices[activeOffice].email}
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#1a1a2e] text-white p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">We&apos;d love to hear from you</h2>
          <p className="text-gray-300 mb-6">Please fill out the following form in order to contact us:</p>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={e => e.preventDefault()}>
            <div>
              <label className="block text-sm mb-1">First name *</label>
              <input type="text" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
            </div>
            <div>
              <label className="block text-sm mb-1">Email *</label>
              <input type="email" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
            </div>
            <div>
              <label className="block text-sm mb-1">Phone *</label>
              <input type="tel" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
            </div>
            <div>
              <label className="block text-sm mb-1">Postal code *</label>
              <input type="text" className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded" />
            </div>
            <div>
              <label className="block text-sm mb-1">State/Region</label>
              <select className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:border-[#c8a951] rounded">
                <option value="">Select State</option>
                {indianStates.map(state => (
                  <option key={state} value={state} className="text-black">{state}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea className="w-full px-3 py-2 bg-white/10 border border-white/20 text-white text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#c8a951] rounded h-10" placeholder="Your message"></textarea>
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="bg-[#c41230] hover:bg-[#a50f28] text-white px-8 py-3 text-sm font-medium transition-colors inline-flex items-center gap-2">
                Submit <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
