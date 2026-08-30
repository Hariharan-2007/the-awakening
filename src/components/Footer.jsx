import { useState } from 'react';
import { RiFlashlightFill, RiTwitterXLine, RiRedditLine, RiInstagramLine, RiDiscordLine, RiArrowRightLine } from 'react-icons/ri';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'News', href: '#news' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'About', href: '#about' },
];

const socials = [
  { icon: RiTwitterXLine, label: 'Twitter/X', href: '#' },
  { icon: RiRedditLine, label: 'Reddit', href: '#' },
  { icon: RiInstagramLine, label: 'Instagram', href: '#' },
  { icon: RiDiscordLine, label: 'Discord', href: '#' },
];

function handleNav(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-abyss border-t border-surface3" role="contentinfo" aria-label="Site footer">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button
              onClick={() => handleNav('#home')}
              className="flex items-center gap-2 mb-4 group"
              aria-label="Go to home"
            >
              <div className="relative w-8 h-8">
                <div className="absolute inset-0 bg-electric-500 rounded-lg opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
                <RiFlashlightFill className="absolute inset-0 w-full h-full text-electric-400 p-1" />
              </div>
              <span className="font-display font-black text-xl tracking-widest text-white">
                THE <span className="gradient-text">AWAKENING</span>
              </span>
            </button>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-sm">
              Documenting humanity's most extraordinary 48 hours. A fictional interactive experience
              exploring what would happen if the world woke up with superpowers.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-surface2 border border-surface3 flex items-center justify-center text-slate-400 hover:text-white hover:border-electric-500/40 hover:bg-surface3 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="text-slate-400 hover:text-electric-400 text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                    aria-label={`Go to ${link.label}`}
                  >
                    <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200 text-electric-400">→</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-2">Stay Informed</h3>
            <p className="text-slate-500 text-sm mb-5">
              Get fictional updates as the story develops.
            </p>
            {subscribed ? (
              <div className="glass-card rounded-xl p-4 border border-electric-500/30 text-center">
                <p className="text-electric-400 font-semibold text-sm">✓ You're subscribed!</p>
                <p className="text-slate-500 text-xs mt-1">Updates coming soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full px-4 py-2.5 bg-surface2 border border-surface3 hover:border-slate-600 focus:border-electric-500 text-white placeholder:text-slate-600 rounded-lg text-sm transition-colors focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-primary flex items-center justify-center gap-2 text-sm py-2.5"
                  aria-label="Subscribe to newsletter"
                >
                  Subscribe <RiArrowRightLine size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-surface3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            © 2026 The Awakening. A fictional interactive experience.
          </p>
          <p className="text-slate-700 text-xs text-center">
            Built for the hackathon · All content is fictional
          </p>
        </div>
      </div>
    </footer>
  );
}
