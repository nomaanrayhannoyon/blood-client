import Image from "next/image";
import { SkipLink } from "@/components/ui/skip-link";
import { BallPulse } from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column - Hero content */}
        <div>
          <SkipLink />
          <div className="mb-6">
            <span className="inline-flex items-center rounded-full bg-[var(--emerald-green)]/20 px-3 py-1 text-sm text-[var(--emerald-green)]">
              <svg className="-ml-1 mr-2 h-4 w-4 text-[var(--emerald-green)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
              </svg>
              Safe Donation
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Donate Blood, Save Lives Together
          </h1>
          
          <p className="text-lg text-[var(--muted-gray)] max-w-xl mb-8">
            Join thousands of donors in saving lives every day. Your single donation can save up to three lives.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              className="bg-[var(--blood-red)] text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-[var(--deep-green)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--blood-red)] focus-visible:ring-offset-2"
            >
              Join as a Donor
            </button>
            <button 
              className="bg-white text-[var(--deep-green)] px-6 py-3 rounded-md text-sm font-medium border border-[var(--deep-green)] hover:bg-[var(--deep-green)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--deep-green)] focus-visible:ring-offset-2"
            >
              Search Donors
            </button>
          </div>
        </div>

        {/* Right column - Illustration */}
        <div className="relative">
          <Image
            src="/images/blood-donation-illustration.svg"
            alt="Blood donation illustration with hands holding a blood drop"
            width={500}
            height={500}
            className="rounded-2xl object-cover shadow-2xl"
          />
          <div className="absolute -inset-2 bg-[var(--emerald-green)] opacity-20 rounded-3xl blur-lg transform overflow-hidden ease-inout duration-700 hover:scale-[105%] transition-transform" />
        </div>
      </div>

      {/* Stats section at bottom */}
      <div className="mt-20 max-w-[1400px] mx-auto grid grid-cols-2 gap-6 pt-12">
        <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card hover:translate-y-2 transition-transform hover:shadow-xl">
          <div className="text-3xl font-bold text-[var(--blood-red)]">10K+</div>
          <div className="text-[var(--muted-gray)] mt-1">Donations Saved</div>
        </div>
        <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card hover:translate-y-2 transition-transform hover:shadow-xl">
          <div className="text-3xl font-bold text-[var(--emerald-green)]">1M+</div>
          <div className="text-[var(--muted-gray)] mt-1">Lives Saved</div>
        </div>
      </div>

      {/* Contact section */}
      <div className="mt-12 max-w-[1400px] mx-auto p-8 bg-[var(--deep-green)] rounded-2xl text-white">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
            <p className="text-[var(--muted-gray)] mb-4">
              Have questions about blood donation? Get in touch with our team.
            </p>
            <div className="space-y-3">
              <p className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[var(--emerald-green)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22 6 12 13 2 6"></polyline>
                </svg>
                <span>Email: info@vitaldrop.bd</span>
              </p>
              <p className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[var(--emerald-green)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2 19.79 19.79 0 0 1 2 4.12v3".path>
                  <polyline points="22 6 12 13 2 6"></polyline>
                </svg>
                <span>Phone: +880 1234 567890</span>
              </p>
              <p className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[var(--emerald-green)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>Address: Dhaka, Bangladesh</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-[var(--muted-gray)]">
              <li><a href="#features" className="underline hover:text-[var(--blood-red)]">Features</a></li>
              <li><a href="#about" className="underline hover:text-[var(--blood-red)]">About</a></li>
              <li><a href="/auth/login" className="underline hover:text-[var(--blood-red)]">Login</a></li>
              <li><a href="/auth/register" className="underline hover:text-[var(--blood-red)]">Register</a></li>
              <li><a href="/donor/dashboard" className="underline hover:text-[var(--blood-red)]">Donor Dashboard</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="bg-[var(--card)] rounded-full p-2 hover:bg-[var(--emerald-green)] transition-colors">
                <svg className="h-5 w-5 text-[var(--muted-gray)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 4 1 3.5 4a4 4 0 0 1 2.86-3.01 7 7 0 1 1 5.45 6.64L23 22l-4-4.14"></path>
                </svg>
              </a>
              <a href="#" className="bg-[var(--card)] rounded-full p-2 hover:bg-[var(--emerald-green)] transition-colors">
                <svg className="h-5 w-5 text-[var(--muted-gray)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9.39a9.96 9.96 0 0 1-3.5 1.53v1h-2v4h2v4h-2v4h2v4h-2v4h2v4h-2v4h2v3a1 1 0 0 0 1 .07A10.96 10.96 0 0 1 23 21a10.96 10.96 0 0 1-2.18-.07 4.5 4.5 0 0 0 .85-.61 4 4 0 0 0 1.3-1.24h-.05a4.5 4.5 0 0 0-.12-.05a4 4 0 0 0-5.32 1.89A7.98 7.98 0 0 0 5 12a7.98 7.98 0 0 0-.55-3.11 4.5 4.5 0 0 0 .85-.6l.04-.03a4 4 0 0 0-.39-1.28 4.5 4.5 0 0 0-.1-.02h-.05a10.65 10.65 0 0 1-4.28-2.08c.03-.34.05-.69.05-.104 0-.26-.01-.51-.01-.76a4.48 4.48 0 0 0-1.86-1.33A10.99 10.99 0 0 1 1 11.75a11 11 0 0 1 6.64-7.84 10.98 10.99 0 0 1 1.53-3.14z"></path>
                </svg>
              </a>
              <a href="#" className="bg-[var(--card)] rounded-pill p-2 hover:bg-[var(--emerald-green)] transition-colors">
                <svg className="h-5 w-5 text-[var(--muted-gray)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9.39a9.96 9.96 0 0 1-3.5 1.53v1h-2v4h2v4h-2v4h2v4h-2v4h2v4h-2v4h2v3a1 1 0 0 0 1 .07A10.96 10.96 0 0 1 23 21a10.96 10.96 0 0 1-2.18-.07 4.5 4.5 0 0 0 .85-.61 4 4 0 0 0 1.3-1.24h-.05a4.5 4.5 0 0 0-.12-.05a4 4 0 0 0-5.32 1.89A7.98 7.98 0 0 0 5 12a7.98 7.98 0 0 0-.55-3.11 4.5 4.5 0 0 0 .85-.6l.04-.03a4 4 0 0 0-.39-1.28 4.5 4.5 0 0 0-.1-.02h-.05a10.65 10.65 0 0 1-4.28-2.08c.03-.34.05-.69.05-.104 0-.26-.01-.51-.01-.76a4.48 4.48 0 0 0-1.86-1.33A10.99 10.99 0 0 1 1 11.75a11 11 0 0 1 6.64-7.84 10.98 10.99 0 0 1 1.53-3.14z"></path>
                </svg>
              </a>
              <a href="#" className="bg-[var(--card)] rounded-pill p-2 hover:bg-[var(--emerald-green)] transition-colors">
                <svg className="h-5 w-5 text-[var(--muted-gray)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M16 16s-4-5.69-4-9 1.99-9 4-9" fill="none"></path>
                  <path d="M16 3a5 5 0 0 1 5 5v1h-2v-1a5 5 0 0 1-5-5" fill="none"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}