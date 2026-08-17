import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../sections/Navigation';
import { FooterWithSitemap } from '../sections/Footer';
import { VisaLogo, MastercardLogo, AmexLogo, StripeLogo } from '../components/PaymentLogos';

export default function PaymentOptions() {
  const lastUpdated = "August 17, 2026";

  const paymentMethods = [
    {
      title: "Credit & Debit Cards",
      description: "We accept all major international credit and debit cards with fast, secure processing.",
      items: ["Visa", "Mastercard", "American Express", "Discover", "JCB", "UnionPay"],
      badges: [<VisaLogo key="visa" className="h-9 w-auto rounded shadow-sm" />, <MastercardLogo key="mc" className="h-9 w-auto rounded shadow-sm" />, <AmexLogo key="amex" className="h-9 w-auto rounded shadow-sm" />, <StripeLogo key="stripe" className="h-9 w-auto rounded shadow-sm" />]
    },
    {
      title: "Digital & Mobile Wallets",
      description: "Enjoy instant 1-click checkout using your preferred mobile wallet or digital payment service.",
      items: ["PayPal", "Apple Pay", "Google Pay", "Link by Stripe"],
      badgeText: "Instant Checkout"
    },
    {
      title: "Encrypted & Secure Gateways",
      description: "All payments are routed through PCI-DSS Level 1 certified payment processors with 256-bit SSL encryption.",
      items: ["Stripe Checkout", "3D Secure 2.0 Card Authentication", "Fraud Defense Protocol"],
      badgeText: "Bank-Grade Security"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navigation />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Payment Options & Security
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
            Safe, swift, and flexible payment methods to make your digital book and account purchases seamless.
          </p>
          <p className="text-xs text-blue-200 mt-4">Last Updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Payment Methods Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {paymentMethods.map((method, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{method.description}</p>
                <ul className="text-xs text-gray-500 space-y-1 mb-4">
                  {method.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-green-500 font-bold">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              {method.badges ? (
                <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                  {method.badges}
                </div>
              ) : (
                <div className="pt-2 border-t border-gray-100">
                  <span className="inline-block bg-blue-50 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                    {method.badgeText}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Detailed Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              1. Accepted Payment Methods
            </h2>
            <p className="mb-3">
              We offer multiple secure ways to pay for your orders. During checkout, you can select your preferred payment method from our certified gateways:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li><strong>Credit & Debit Cards:</strong> We accept Visa, Mastercard, American Express, and Discover. Simply enter your card details during the payment step.</li>
              <li><strong>Digital Wallets:</strong> Fast-track your checkout with PayPal, Apple Pay, Google Pay, and Stripe Link on supported devices.</li>
              <li><strong>International Cards:</strong> We support multi-currency transactions from customers worldwide.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              2. Bank-Grade Security & Data Protection
            </h2>
            <p className="mb-3">
              Your security is paramount. When making a purchase on our platform:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>All communications and transactions are encrypted with <strong>256-bit Secure Sockets Layer (SSL)</strong> encryption.</li>
              <li>We adhere strictly to <strong>PCI-DSS (Payment Card Industry Data Security Standard) Level 1</strong> compliance.</li>
              <li>We never store or log your credit card numbers or security CVV codes on our servers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              3. Currency and Billing Details
            </h2>
            <p>
              All prices are listed in US Dollars (USD) unless explicitly switched. Your bank or card provider will automatically calculate currency exchange rates if your native currency is different. Your billing statement will show the charge as authorized during checkout.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              4. Instant Digital Delivery After Payment
            </h2>
            <p>
              As soon as payment confirmation is received from the payment gateway, your digital product or account access details will be immediately generated and emailed to your specified address.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              5. Have Payment Questions?
            </h2>
            <p>
              If your payment failed, or if you need assistance with an invoice or charge, our billing support is available to assist you at{' '}
              <a href="mailto:solaromegastoreinc@gmail.com" className="text-blue-600 hover:underline font-medium">
                solaromegastoreinc@gmail.com
              </a>{' '}
              or via our <Link to="/contactus" className="text-blue-600 hover:underline font-medium">Contact Us</Link> page.
            </p>
          </section>
        </div>
      </main>

      <FooterWithSitemap />
    </div>
  );
}
