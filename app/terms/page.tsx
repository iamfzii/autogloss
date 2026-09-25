import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service - AutoGloss Car Detailing Lahore',
  description: 'Read our terms and conditions for using AutoGloss car detailing services in Lahore.',
  alternates: {
    canonical: 'https://autogloss.pk/terms/',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container-apple">
          <div className="max-w-4xl mx-auto animate-fade-up duration-500">
            <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-6">Terms of Service</h1>
            <p className="text-lg text-primary-600 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="prose prose-lg max-w-none space-y-8 animate-fade-up duration-500">
              <section className="bg-primary-50 p-6 rounded-2xl">
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Agreement to Terms</h2>
                <p className="text-primary-700">
                  By accessing and using AutoGloss car detailing services, you agree to be bound by these Terms of Service.
                  If you disagree with any part of these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Services Offered</h2>
                <div className="bg-white border-2 border-primary-200 p-6 rounded-xl">
                  <p className="text-primary-700 mb-4">
                    AutoGloss provides professional mobile car detailing services in Lahore, including:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-primary-600">
                    <li>Complete Car Detailing</li>
                    <li>General Car Service and Maintenance</li>
                    <li>Interior Cleaning and Detailing</li>
                    <li>Deep Exterior Wash</li>
                    <li>Additional specialized services as advertised</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Booking and Appointments</h2>
                <div className="space-y-4">
                  <div className="bg-accent-50 border-2 border-accent-200 p-6 rounded-xl">
                    <h3 className="text-xl font-semibold text-primary-800 mb-2">Booking Process</h3>
                    <ul className="space-y-2 text-primary-600">
                      <li className="flex items-start gap-3">
                        <span className="text-accent-600 font-bold">•</span>
                        <span>All bookings must be confirmed via phone or WhatsApp</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-accent-600 font-bold">•</span>
                        <span>We reserve the right to confirm availability before accepting bookings</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-accent-600 font-bold">•</span>
                        <span>Booking times are approximate and may vary based on location and traffic</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-accent-50 border-2 border-accent-200 p-6 rounded-xl">
                    <h3 className="text-xl font-semibold text-primary-800 mb-2">Cancellation Policy</h3>
                    <ul className="space-y-2 text-primary-600">
                      <li className="flex items-start gap-3">
                        <span className="text-accent-600 font-bold">•</span>
                        <span>Cancellations must be made at least 4 hours before scheduled service</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-accent-600 font-bold">•</span>
                        <span>Late cancellations may be subject to a cancellation fee</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="text-accent-600 font-bold">•</span>
                        <span>We reserve the right to cancel or reschedule due to weather or emergencies</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Pricing and Payment</h2>
                <div className="bg-white border-2 border-primary-200 p-6 rounded-xl">
                  <ul className="space-y-3 text-primary-700">
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>Prices are subject to change without prior notice</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>Final pricing may vary based on vehicle condition and size</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>Payment is due upon completion of service</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>We accept cash, bank transfer, JazzCash, EasyPaisa, and credit/debit cards</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>Promotional discounts are subject to terms and conditions</span>
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Customer Responsibilities</h2>
                <div className="bg-green-50 border-2 border-green-200 p-6 rounded-xl">
                  <p className="text-primary-700 mb-4">As a customer, you agree to:</p>
                  <ul className="list-disc list-inside space-y-2 text-primary-600">
                    <li>Provide accurate booking information and service address</li>
                    <li>Ensure vehicle is accessible at scheduled time</li>
                    <li>Remove valuable items from the vehicle before service</li>
                    <li>Provide access to water and electricity if needed</li>
                    <li>Inform us of any pre-existing vehicle damage</li>
                    <li>Be present or designate someone to accept the service</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Service Guarantee</h2>
                <div className="bg-primary-50 p-6 rounded-xl">
                  <p className="text-primary-700 mb-4">
                    We stand behind the quality of our work with a 100% satisfaction guarantee:
                  </p>
                  <ul className="list-disc list-inside space-y-2 text-primary-600">
                    <li>If you're not satisfied, we'll make it right or provide a refund</li>
                    <li>Claims must be made within 24 hours of service completion</li>
                    <li>We reserve the right to inspect the vehicle before processing refunds</li>
                    <li>Guarantee does not cover damage caused by customer negligence</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Liability and Insurance</h2>
                <div className="bg-white border-2 border-primary-200 p-6 rounded-xl">
                  <ul className="space-y-3 text-primary-700">
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>AutoGloss is fully insured for service-related damages</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>We are not liable for pre-existing damage not reported before service</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>We are not responsible for items left in the vehicle</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary-600 font-bold">•</span>
                      <span>Maximum liability is limited to the cost of the service provided</span>
                    </li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Intellectual Property</h2>
                <p className="text-primary-700">
                  All content on our website, including text, graphics, logos, and images, is the property of AutoGloss
                  and protected by copyright laws. Unauthorized use is prohibited.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Limitation of Liability</h2>
                <p className="text-primary-700">
                  To the maximum extent permitted by law, AutoGloss shall not be liable for any indirect, incidental,
                  special, consequential, or punitive damages resulting from your use of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Governing Law</h2>
                <p className="text-primary-700">
                  These Terms of Service are governed by the laws of Pakistan. Any disputes shall be resolved in the
                  courts of Lahore, Pakistan.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Changes to Terms</h2>
                <p className="text-primary-700">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon
                  posting to our website. Your continued use of our services constitutes acceptance of the modified terms.
                </p>
              </section>

              <section className="bg-primary-900 text-white p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                <p className="mb-4">
                  For questions about these Terms of Service, please contact us:
                </p>
                <div className="space-y-2">
                  <p><strong>Phone:</strong> <a href="tel:+923211193183" className="text-accent-400 hover:underline">0321-1193183</a></p>
                  <p><strong>Email:</strong> <a href="mailto:info@autogloss.pk" className="text-accent-400 hover:underline">info@autogloss.pk</a></p>
                  <p><strong>WhatsApp:</strong> <a href="https://wa.me/923211193183" className="text-accent-400 hover:underline">0321-1193183</a></p>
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
