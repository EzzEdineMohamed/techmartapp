import {
  ShieldCheck,
  Clock,
  //   Twitter,
  //   Instagram,
  //   Youtube,
  //   Github,
  CreditCard,
  Cpu,
} from "lucide-react";
import { Separator } from "../ui/separator";

const footerLinks : Record<string, string[]> = {
  Product: [
    "Browse Laptops",
    "Smartphones",
    "Audio & Headphones",
    "Smart Home",
    "Gaming Gear",
    "Accessories",
    "New Arrivals",
  ],
  Company: [
    "About TechMart",
    "Careers",
    "Press Room",
    "Investor Relations",
    "Blog",
    "Sustainability",
  ],
  Resources: [
    "Help Center",
    "Shipping & Delivery",
    "Returns & Refunds",
    "Track My Order",
    "Warranty Info",
    "Compare Products",
    "Buyer's Guide",
  ],
  Legal: [
    "Privacy Policy",
    "Terms of Service",
    "Cookie Policy",
    "Accessibility",
    "Sitemap",
  ],
};

// const socialLinks: { icon: React.ElementType; label: string }[] = [
//   { icon: <Twitter />,   label: "Twitter"   },
//   { icon: <Instagram />, label: "Instagram" },
//   { icon: <Youtube />,   label: "YouTube"   },
//   { icon: <Github />,    label: "GitHub"    },
// ];

const paymentMethods: string[] = ["Visa", "Mastercard", "PayPal", "Apple Pay"];

export default function Footer() {
  return (
    <footer className="bg-white text-black font-sans border-t border-gray-200">
      <div className="max-w-[90%] mx-auto px-6 pt-14">
        {/* ── Main grid ── */}
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-[220px_1fr_1fr_1fr_1fr] lg:gap-10">
          {/* ── Brand column ── */}
          <div className="col-span-2 lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-1">
              <div className="bg-black rounded-md p-1.5">
                <Cpu className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span
                className="text-[22px] font-bold tracking-tight text-black"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Tech<span className="text-black">Mart</span>
              </span>
            </div>

            {/* Tagline */}
            <p className="text-[13px] text-gray-500 mt-2 leading-relaxed max-w-50">
              Your destination for cutting-edge tech at the best prices.
            </p>

            {/* Social icons */}
            <div className="flex gap-2 mt-5">
              {/* {socialLinks.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="
                    group
                    w-8 h-8
                    border border-gray-300
                    rounded-md
                    flex items-center justify-center
                    text-gray-500
                    transition-all duration-200
                    hover:bg-black hover:border-black hover:text-white
                  "
                >
                  <Icon
                    className="w-3.5 h-3.5 text-gray-500 group-hover:text-white transition-colors duration-200"
                    strokeWidth={1.75}
                  />
                </button>
              ))} */}
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mt-5">
              <span className="inline-flex items-center gap-1.5 bg-gray-100 border border-gray-200 rounded-md px-2.5 py-1 text-[11.5px] text-gray-600">
                <ShieldCheck className="w-3 h-3 text-black" strokeWidth={2} />
                Secure Checkout
              </span>
              <span className="inline-flex items-center gap-1.5 bg-gray-100 border border-gray-200 rounded-md px-2.5 py-1 text-[11.5px] text-gray-600">
                <Clock className="w-3 h-3 text-black" strokeWidth={2} />
                24/7 Support
              </span>
            </div>
          </div>

          {/* ── Sitemap columns ── */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4
                className="text-[11px] font-semibold uppercase tracking-[1.5px] text-black mb-4"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {group}
              </h4>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="block text-[13.5px] text-gray-500 py-1 hover:text-black transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="max-w-275 mx-auto px-6 mt-10">
        <Separator className="bg-gray-200" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-5">
          <p className="text-[12px] text-gray-400">
            © {new Date().getFullYear()} TechMart, Inc. All rights reserved.
          </p>

          {/* Payment badges */}
          <div className="flex flex-wrap gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="inline-flex items-center gap-1.5 bg-gray-100 border border-gray-200 rounded-md px-2.5 py-1 text-[11.5px] text-gray-600"
              >
                <CreditCard className="w-3 h-3 text-black" strokeWidth={2} />
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
