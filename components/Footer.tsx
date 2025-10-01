import Link from 'next/link';
import { Stethoscope, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Doctors', href: '/#doctors' },
    { name: 'Bookings', href: '/bookings' },
    { name: 'Blogs', href: '/blogs' },
  ];

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: Github },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  ];

  return (
    <footer className="border-t bg-gray-50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
            <Stethoscope className="h-8 w-8" />
            <span>MediCare</span>
          </Link>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                aria-label={social.name}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          <div className="text-center text-sm text-gray-500 pt-6 border-t w-full">
            <p>&copy; {new Date().getFullYear()} MediCare. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
