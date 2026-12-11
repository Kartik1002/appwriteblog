// ---------------------------------------------------------------------------
// components/layout/Footer.jsx
// ---------------------------------------------------------------------------
// Site footer. The link columns are plain data (FOOTER_SECTIONS), so adding a
// link or a column is a one-line change instead of copy-pasting JSX.
// All links currently point to "/" - replace them with real pages later.
// ---------------------------------------------------------------------------

import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

const FOOTER_SECTIONS = [
  {
    title: "Company",
    links: ["Features", "Pricing", "Affiliate Program", "Press Kit"],
    widthClass: "lg:w-2/12",
  },
  {
    title: "Support",
    links: ["Account", "Help", "Contact Us", "Customer Support"],
    widthClass: "lg:w-2/12",
  },
  {
    title: "Legals",
    links: ["Terms & Conditions", "Privacy Policy", "Licensing"],
    widthClass: "lg:w-3/12",
  },
];

function Footer() {
  return (
    <section className="relative overflow-hidden py-10 bg-gray-400 border border-t-2 border-t-black">
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="-m-6 flex flex-wrap">
          {/* Left block: logo + copyright */}
          <div className="w-full p-6 md:w-1/2 lg:w-5/12">
            <div className="flex h-full flex-col justify-between">
              <div className="mb-4 inline-flex items-center">
                <Logo width="100px" />
              </div>
              <p className="text-sm text-gray-600">
                &copy; Copyright {new Date().getFullYear()}. All Rights Reserved.
              </p>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div
              key={section.title}
              className={`w-full p-6 md:w-1/2 ${section.widthClass}`}
            >
              <h3 className="tracking-px mb-9 text-xs font-semibold uppercase text-gray-500">
                {section.title}
              </h3>
              <ul>
                {section.links.map((label) => (
                  <li key={label} className="mb-4">
                    <Link
                      to="/"
                      className="text-base font-medium text-gray-900 hover:text-gray-700"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Footer;
