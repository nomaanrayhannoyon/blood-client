import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-10 pb-16">
      <div className="max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left column - Hero content */}
        <div>
          <div className="mb-6">
            <span className="inline-flex items-center rounded-full bg-[var(--emerald-green)]/20 px-3 py-1 text-sm font-medium text-[var(--emerald-green)]">
              <svg
                className="-ml-1 mr-2 h-4 w-4 text-[var(--emerald-green)]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
              </svg>
              Safe Donation
            </span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-[var(--deep-green)] mb-4">
            Donate Blood, Save Lives Together
          </h1>

          <p className="text-lg text-[var(--muted-gray)] max-w-xl mb-8">
            Join thousands of donors in saving lives every day. Your single donation can save up to three lives.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" variant="danger" href="/auth/register">
              Join as a Donor
            </Button>
            <Button asChild size="lg" variant="secondary" href="/search-donors">
              Search Donors
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-[var(--muted-gray)]">
            <Link href="/donation-requests" className="underline hover:text-[var(--blood-red)]">
              Browse Donation Requests
            </Link>
            <Link href="/funding" className="underline hover:text-[var(--emerald-green)]">
              Support the Cause
            </Link>
          </div>
        </div>

        {/* Right column - Illustration */}
        <div className="relative">
          <div className="absolute -inset-2 bg-[var(--emerald-green)] opacity-20 rounded-3xl blur-lg" />
          <Image
            src="/images/blood-donation-illustration.svg"
            alt="Blood donation illustration with hands holding a blood drop"
            width={520}
            height={520}
            priority
            className="relative rounded-2xl object-cover shadow-2xl"
          />
        </div>
      </div>

      {/* Stats section */}
      <div id="features" className="mt-20 max-w-[1400px] mx-auto w-full grid grid-cols-1 sm:grid-cols-2 gap-6 pt-12">
        <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card hover:-translate-y-1 transition-transform hover:shadow-xl">
          <div className="text-3xl font-bold text-[var(--blood-red)]">10K+</div>
          <div className="text-[var(--muted-gray)] mt-1">Donations Saved</div>
        </div>
        <div className="bg-[var(--card)] rounded-2xl p-6 shadow-card hover:-translate-y-1 transition-transform hover:shadow-xl">
          <div className="text-3xl font-bold text-[var(--emerald-green)]">1M+</div>
          <div className="text-[var(--muted-gray)] mt-1">Lives Saved</div>
        </div>
      </div>

      {/* Contact section */}
      <div id="about" className="mt-12 max-w-[1400px] mx-auto w-full p-8 bg-[var(--deep-green)] rounded-2xl text-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Contact Us</h3>
            <p className="text-[var(--muted-gray)] mb-4">
              Have questions about blood donation? Get in touch with our team.
            </p>
            <div className="space-y-3">
              <p className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[var(--emerald-green)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="22 6 12 13 2 6" />
                </svg>
                <span>Email: info@vitaldrop.bd</span>
              </p>
              <p className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[var(--emerald-green)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Phone: +880 1234 567890</span>
              </p>
              <p className="flex items-start gap-3">
                <svg className="h-5 w-5 text-[var(--emerald-green)] mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Address: Dhaka, Bangladesh</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-[var(--muted-gray)]">
              <li><Link href="#features" className="underline hover:text-[var(--blood-red)]">Features</Link></li>
              <li><Link href="#about" className="underline hover:text-[var(--blood-red)]">About</Link></li>
              <li><Link href="/auth/login" className="underline hover:text-[var(--blood-red)]">Login</Link></li>
              <li><Link href="/auth/register" className="underline hover:text-[var(--blood-red)]">Register</Link></li>
              <li><Link href="/donor/dashboard" className="underline hover:text-[var(--blood-red)]">Donor Dashboard</Link></li>
              <li><Link href="/chatbot" className="underline hover:text-[var(--blood-red)]">AI Assistant</Link></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {["Facebook", "Twitter", "LinkedIn"].map((name, index) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="bg-[var(--card)] rounded-full p-2 hover:bg-[var(--emerald-green)] transition-colors"
                >
                  <svg className="h-5 w-5 text-[var(--deep-green)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {index === 0 ? (
                      <>
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      </>
                    ) : index === 1 ? (
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    ) : (
                      <>
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </>
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-10 max-w-[1400px] mx-auto w-full text-center text-sm text-[var(--muted-gray)]">
        © {new Date().getFullYear()} VitalDrop. Donate Blood, Save Lives Together.
      </footer>
    </main>
  );
}
