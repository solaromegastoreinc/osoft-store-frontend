import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../sections/Navigation';
import { FooterWithSitemap } from '../sections/Footer';

export default function RefundPolicy() {
  const lastUpdated = "August 17, 2026";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navigation />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Refund & Replacement Policy
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
            Your satisfaction is our highest priority. Benefit from our comprehensive guarantee, warranty, and refund terms.
          </p>
          <p className="text-xs text-blue-200 mt-4">Last Updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Highlight Box */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-center gap-4">
          <div className="bg-white/20 p-3 rounded-full text-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold">100% Satisfaction Guarantee</h3>
            <p className="text-blue-100 text-sm mt-1">
              Your satisfaction is guaranteed. Benefit from a complete 2 year warranty, free 1 to 1 replacement, or receive a full refund if you are not completely satisfied.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              1. Overview
            </h2>
            <p>
              We stand firmly behind the quality of every digital eBook, product, and premium service we provide. We want you to feel completely confident with your purchase, which is why we offer an industry-leading warranty and a straightforward refund process.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              2. 2-Year Warranty & Free 1-to-1 Replacement
            </h2>
            <p className="mb-3">
              All eligible digital products and services purchased through our store are covered by our <strong>2-year complete warranty</strong>:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>If you experience any technical access issues, invalid credentials, or file corruption during the warranty duration, our support team will provide a <strong>free 1-to-1 replacement</strong> immediately.</li>
              <li>Replacements are processed swiftly to ensure zero or minimal disruption to your reading and learning experience.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              3. Refund Eligibility & Full Money-Back Policy
            </h2>
            <p className="mb-3">
              If our product or service fails to meet your expectations and a replacement cannot resolve the issue, you are eligible for a full refund:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li><strong className="text-gray-800">Defective or Inaccessible Products:</strong> If a digital file cannot be downloaded/opened or credentials cannot be validated, and our support cannot rectify it.</li>
              <li><strong className="text-gray-800">Duplicate Orders:</strong> If you accidentally placed duplicate orders for the same product, duplicate charges will be refunded in full.</li>
              <li><strong className="text-gray-800">Satisfaction Window:</strong> If you are not completely satisfied with your purchase, submit a request within the initial review period.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              4. How to Request a Replacement or Refund
            </h2>
            <p className="mb-3">To initiate a replacement or refund, follow these simple steps:</p>
            <ol className="list-decimal pl-6 space-y-2 text-gray-600">
              <li>Send an email to <a href="mailto:solaromegastoreinc@gmail.com" className="text-blue-600 hover:underline font-medium">solaromegastoreinc@gmail.com</a> with the subject line <em>"Refund / Replacement Request - [Your Order ID]"</em>.</li>
              <li>Provide your order number, the email address used during purchase, and a brief description of the issue.</li>
              <li>Our dedicated customer care team will review your inquiry and respond within 24–48 hours with replacement details or refund confirmation.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              5. Refund Processing Timeline
            </h2>
            <p>
              Once approved, refunds are credited back to your original payment method (e.g., credit card, debit card, or payment provider). Typically, funds reflect in your account within 3 to 7 business days, depending on your card issuer or banking institution.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              6. Need Assistance?
            </h2>
            <p>
              For any questions or urgent support regarding your purchase, please contact our support team at{' '}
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
