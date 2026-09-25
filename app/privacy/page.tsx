import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy - AutoGloss Car Detailing Lahore',
  description: 'Learn how AutoGloss protects your privacy and handles your personal information.',
  alternates: {
    canonical: 'https://autogloss.pk/privacy/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container-apple">
          <div className="max-w-4xl mx-auto animate-fade-up duration-500">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">Privacy Policy</h1>
            <p className="text-lg text-primary-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-lg max-w-none space-y-8 animate-fade-up duration-500">
              <section className="bg-primary-50 p-6 rounded-2xl">
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Our Commitment to Your Privacy</h2>
                <p className="text-primary-700">
                  At AutoGloss, we are committed to protecting your privacy and ensuring the security of your personal information.
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Information We Collect</h2>
                <div className="space-y-4">
                  <div className="bg-white border-2 border-primary-200 p-6 rounded-xl">
                    <h3 className="text-xl font-semibold text-primary-800 mb-2">Personal Information</h3>
                    <p className="text-primary-600">
                      When you book a service with us, we collect:
                    </p>
                    <ul className="list-disc list-inside mt-3 space-y-2 text-primary-600">
                      <li>Name and contact information (phone number, email)</li>
                      <li>Service address in Lahore</li>
                      <li>Vehicle type and service preferences</li>
                      <li>Booking date and time preferences</li>
                    </ul>
                  </div>

                  <div className="bg-white border-2 border-primary-200 p-6 rounded-xl">
                    <h3 className="text-xl font-semibold text-primary-800 mb-2">Automatic Information</h3>
                    <p className="text-primary-600">
                      We may automatically collect certain information when you visit our website, including:
                    </p>
                    <ul className="list-disc list-inside mt-3 space-y-2 text-primary-600">
                      <li>Browser type and version</li>
                      <li>Device information</li>
                      <li>IP address and location data</li>
                      <li>Pages visited and time spent on our site</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">How We Use Your Information</h2>
                <div className="bg-accent-50 border-2 border-accent-200 p-6 rounded-xl">
                  <ul className="space-y-3 text-primary-700">
                    <li className="flex items-start gap-3">
                      <span className="text-accent-600 font-bold">•</span>
                      <span>To provide and maintain our car detailing services</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent-600 font-bold">•</span>
                      <span>To contact you regarding your bookings and appointments</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent-600 font-bold">•</span>
                      <span>To send service updates and promotional offers (with your consent)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent-600 font-bold">•</span>
                      <span>To improve our services and customer experience</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-accent-600 font-bold">•</span>
                      <span>To process payments and prevent fraud</span>
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Information Sharing and Disclosure</h2>
                <p className="text-primary-700 mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 text-primary-600">
                  <li>With service providers who assist in operating our business</li>
                  <li>When required by law or to protect our legal rights</li>
                  <li>With your explicit consent</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Data Security</h2>
                <div className="bg-green-50 border-2 border-green-200 p-6 rounded-xl">
                  <p className="text-primary-700">
                    We implement appropriate technical and organizational security measures to protect your personal information
                    against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over
                    the Internet is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Your Rights</h2>
                <p className="text-primary-700 mb-4">You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 text-primary-600">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Withdraw consent at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Cookies</h2>
                <p className="text-primary-700">
                  We use cookies and similar tracking technologies to improve your browsing experience. You can control
                  cookie preferences through your browser settings.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Children's Privacy</h2>
                <p className="text-primary-700">
                  Our services are not directed to individuals under the age of 18. We do not knowingly collect personal
                  information from children.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Changes to This Privacy Policy</h2>
                <p className="text-primary-700">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
                  new Privacy Policy on this page and updating the "Last updated" date.
                </p>
              </section>

              <section className="bg-primary-900 text-white p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
                <p className="mb-4">
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="space-y-2">
                  <p><strong>Phone:</strong> <a href="tel:+923211193183" className="text-accent-400 hover:underline">0321-1193183</a></p>
                  <p><strong>Email:</strong> <a href="mailto:info@autogloss.pk" className="text-accent-400 hover:underline">info@autogloss.pk</a></p>
                  <p><strong>Service Area:</strong> Mobile doorstep service across all areas of Lahore, Pakistan</p>
                </div>
              </section>
            </div>

            <div className="mt-12 text-center">
              <Link
                href="/"
                className="inline-block bg-primary-700 hover:bg-primary-800 text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 hover:scale-105"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
