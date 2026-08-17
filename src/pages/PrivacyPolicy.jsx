import React from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../sections/Navigation';
import { FooterWithSitemap } from '../sections/Footer';

export default function PrivacyPolicy() {
  const lastUpdated = "August 17, 2026";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navigation />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-14 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
          <p className="text-xs text-blue-200 mt-4">Last Updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-12 space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              1. Introduction
            </h2>
            <p>
              Welcome to our platform. We are committed to safeguarding your privacy and ensuring that your personal data is handled securely and responsibly. This Privacy Policy outlines how we collect, store, use, and disclose information when you visit our website, purchase digital products, or communicate with us.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              2. Information We Collect
            </h2>
            <p className="mb-3">We collect several types of information to deliver our services smoothly:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li><strong className="text-gray-800">Account & Contact Information:</strong> Name, email address, and account credentials when you register or make a guest checkout.</li>
              <li><strong className="text-gray-800">Transaction & Billing Data:</strong> Order details, purchase history, and payment status. (Note: We do not store full credit card numbers; payment processing is handled by secure third-party payment gateways).</li>
              <li><strong className="text-gray-800">Technical & Device Data:</strong> IP address, browser type, operating system, and interaction logs to improve website performance and fraud prevention.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              3. How We Use Your Information
            </h2>
            <p className="mb-3">We use your collected information for the following legitimate business purposes:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-600">
              <li>Processing transactions and instantly delivering digital products (eBooks, accounts, licenses) to your email.</li>
              <li>Providing dedicated customer support, warranty fulfillment, and responding to inquiries.</li>
              <li>Maintaining and optimizing site security, verifying user identity, and preventing fraudulent transactions.</li>
              <li>Sending transactional notifications, order confirmations, and optional service updates.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              4. Cookies and Tracking Technologies
            </h2>
            <p>
              We use essential and analytics cookies to maintain your shopping cart, preserve your login session, and analyze site usage patterns. You can adjust your browser settings to refuse cookies, though certain features of our store may not function optimally as a result.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              5. Data Protection and Security
            </h2>
            <p>
              We implement industry-standard security measures, including 256-bit SSL encryption and strict access controls, to safeguard your data. While no internet transmission is 100% secure, we continuously evaluate and enhance our defenses against unauthorized access.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              6. Third-Party Services
            </h2>
            <p>
              We may share necessary data with trusted third-party providers (such as payment gateways, email delivery systems, and analytics partners) strictly to execute our services. We do not sell or rent your personal information to third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              7. Your Rights & Choices
            </h2>
            <p>
              Depending on your jurisdiction, you have the right to access, update, or request the deletion of your personal data. To exercise these rights or make an inquiry, please contact us at our support email.
            </p>
          </section>

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
              8. Contact Us
            </h2>
            <p>
              If you have any questions regarding this Privacy Policy, please reach out to us at{' '}
              <a href="mailto:solaromegastoreinc@gmail.com" className="text-blue-600 hover:underline font-medium">
                solaromegastoreinc@gmail.com
              </a>{' '}
              or through our <Link to="/contactus" className="text-blue-600 hover:underline font-medium">Contact Us</Link> page.
            </p>
          </section>
        </div>
      </main>

      <FooterWithSitemap />
    </div>
  );
}
