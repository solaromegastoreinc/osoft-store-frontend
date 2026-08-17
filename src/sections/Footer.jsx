import { Typography } from "@material-tailwind/react";
import { Link } from 'react-router-dom';
import { PaymentLogosRow } from '../components/PaymentLogos';

const gotoContactUs = () => {
  navigate('/contactus');
  closePanel();
};

const gotoAboutUs = () => {
  navigate('/aboutus');
  closePanel();
};

// Directly define the content for each section based on the image
const footerContent = {
  books: {
    title: "Osoft",
    description: "Books Delivered. Imagination Unlimited.",
  },
  quickLinks: {
    title: "Quick Links",
    links: [
      { name: "Home", path: "/" },
      { name: "All Books", path: "/AllBooks" },
      { name: "About Us", path: "/aboutus" },
      { name: "Contact", path: "/contactus" },
    ],
  },
  policies: {
    title: "Customer Care & Policies",
    links: [
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Refund & Replacement", path: "/refund-policy" },
      { name: "Terms of Use", path: "/terms-of-use" },
      { name: "Payment Options", path: "/payment-options" },
    ],
  },
  contact: {
    title: "Contact",
    details: [
      "Email: solaromegastoreinc@gmail.com",
    ],
  },
  weAccept: {
    title: "We Accept",
  },
};

const currentYear = new Date().getFullYear();

export function FooterWithSitemap() {
  return (
    <footer className="w-full bg-black py-12 px-8 text-white">
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
        {/* Books Section */}
        <div className="lg:col-span-1">
          <Typography variant="h6" className="mb-4 font-bold">
            {footerContent.books.title}
          </Typography>
          <Typography variant="small" className="font-normal text-gray-300">
            {footerContent.books.description}
          </Typography>
        </div>

        {/* Quick Links Section */}
        <div>
          <Typography variant="h6" className="mb-4 font-bold">
            {footerContent.quickLinks.title}
          </Typography>
          <ul className="space-y-1.5">
            {footerContent.quickLinks.links.map((link, linkIdx) => (
              <li key={linkIdx}>
                <Link
                  to={link.path}
                  className="text-gray-300 font-normal inline-block hover:text-blue-400 transition-colors text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Policies Section */}
        <div>
          <Typography variant="h6" className="mb-4 font-bold">
            {footerContent.policies.title}
          </Typography>
          <ul className="space-y-1.5">
            {footerContent.policies.links.map((link, linkIdx) => (
              <li key={linkIdx}>
                <Link
                  to={link.path}
                  className="text-gray-300 font-normal inline-block hover:text-blue-400 transition-colors text-sm"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <Typography variant="h6" className="mb-4 font-bold">
            {footerContent.contact.title}
          </Typography>
          <ul className="space-y-1.5">
            {footerContent.contact.details.map((detail, detailIdx) => (
              <li key={detailIdx}>
                <Typography variant="small" className="font-normal text-gray-300 text-sm">
                  {detail}
                </Typography>
              </li>
            ))}
          </ul>
        </div>

        {/* We Accept Section */}
        <div>
          <Typography variant="h6" className="mb-4 font-bold">
            {footerContent.weAccept.title}
          </Typography>
          <PaymentLogosRow />
          <Link
            to="/payment-options"
            className="inline-block mt-3 text-xs text-blue-400 hover:underline"
          >
            Learn more about payment options →
          </Link>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-800 pt-6 flex flex-col justify-center items-center">
        <Typography variant="small" className="text-center text-gray-400 text-xs">
          &copy; {currentYear} Books. All rights reserved.
        </Typography>
      </div>
    </footer>
  );
}