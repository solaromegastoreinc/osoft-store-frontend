import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../sections/Navigation';
import { FooterWithSitemap } from '../sections/Footer';

export default function TermsOfUse() {
  const lastUpdated = "August 17, 2026";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navigation />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Terms of Use
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
            Please read these Terms of Use carefully before using our platform or purchasing digital products.
          </p>
          <p className="text-xs text-blue-200 mt-4">Last Updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing, browsing, or purchasing products on our website, you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              2. Digital Products & License Grant
            </h2>
            <p className="mb-3">
              Upon successful payment, we grant you a non-exclusive, non-transferable, personal license to download and access the purchased digital eBooks and accounts.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Digital products are intended exclusively for personal, non-commercial use.</li>
              <li>You may not redistribute, resell, broadcast, modify, or create derivative works from purchased digital media without explicit written permission.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              3. User Accounts and Guest Checkout
            </h2>
            <p>
              You may purchase products by creating an account or using our streamlined Guest Checkout. If you create an account, you are responsible for maintaining the confidentiality of your credentials and for all activities that occur under your account. You agree to provide accurate and complete contact details (such as a valid email address) so your purchased goods can be delivered properly.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              4. Pricing and Payment
            </h2>
            <p>
              All prices displayed on the store are subject to change without prior notice. We make every effort to display accurate pricing, but in the rare event of a pricing error, we reserve the right to cancel orders placed at an incorrect price, offering a full refund or the option to reorder at the correct price.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              5. Intellectual Property
            </h2>
            <p>
              All trademarks, logos, texts, illustrations, graphics, and software on this website are the intellectual property of the website owners or respective publishers and content creators. They are protected under international copyright and trademark laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              6. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of, or inability to use, our service or digital goods. Our total liability shall not exceed the total amount paid by you for the specific item in dispute.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              7. Changes to Terms
            </h2>
            <p>
              We reserve the right to update or modify these Terms of Use at any time. Any changes will become effective immediately upon posting to this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              8. Contact Information
            </h2>
            <p>
              If you have any questions or require clarification regarding these Terms of Use, please reach out to us at{' '}
              <a href="mailto:solaromegastoreinc@gmail.com" className="text-blue-600 hover:underline font-medium">
                solaromegastoreinc@gmail.com
              </a>{' '}
              or visit our <Link to="/contactus" className="text-blue-600 hover:underline font-medium">Contact Us</Link> page.
            </p>
          </section>
        </div>
      </main>

      <FooterWithSitemap />
    </div>
  );
}
