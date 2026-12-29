"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
} from "lucide-react";

const LEGAL_SECTIONS = [
  {
    num: "01",
    id: "products",
    title: "Products",
    paragraphs: [
      "We sell Makhana (fox nuts), flavoured Makhana snacks, and selected bulk food ingredients.",
      "We try to keep product information, images, prices, and availability accurate. Product appearance or packaging may sometimes vary slightly from the images shown on the website.",
    ],
  },
  {
    num: "02",
    id: "orders",
    title: "Orders",
    paragraphs: [
      "Please provide correct name, address, phone number, and other required details when placing an order.",
      "An order is confirmed after we receive and verify your payment.",
      "We may cancel an order if a product is unavailable, there is an incorrect price or product listing, or the order cannot be fulfilled.",
    ],
  },
  {
    num: "03",
    id: "prices-payment",
    title: "Prices & Payment",
    paragraphs: [
      "All prices shown on the website are subject to change without prior notice.",
      "Payment must be completed through the payment methods available on our website.",
      "For bulk or B2B orders, pricing and payment terms may be confirmed separately through a quotation or invoice.",
    ],
  },
  {
    num: "04",
    id: "shipping-delivery",
    title: "Shipping & Delivery",
    paragraphs: [
      "We will process and dispatch your order after payment confirmation.",
      "Delivery times are estimates and may vary due to courier delays, weather, holidays, or other circumstances beyond our control.",
      "Please make sure your delivery address and contact details are correct.",
    ],
  },
  {
    num: "05",
    id: "cancellation",
    title: "Cancellation",
    paragraphs: [
      "You may request cancellation before your order is dispatched.",
      "Once an order has been dispatched, cancellation may not be possible.",
    ],
  },
  {
    num: "06",
    id: "returns-refunds",
    title: "Returns, Refunds & Replacements",
    paragraphs: [
      "As our products are food and consumable items, we generally do not accept returns for products that have been correctly delivered.",
      <>
        If you receive a product that is{" "}
        <span className="font-semibold text-[#2D1B16]">
          damaged, defective, incorrect, or different from what you ordered
        </span>
        , please contact us within{" "}
        <span className="font-semibold text-[#2D1B16]">48 hours of delivery</span>.
      </>,
      "Please provide your order details and clear photographs of the product and packaging.",
      "After verification, we may offer a replacement or refund.",
      <>
        Approved refunds will normally be processed to the original payment method within{" "}
        <span className="font-semibold text-[#2D1B16]">5–7 business days</span>.
      </>,
    ],
  },
];

const TRAILING_SECTIONS = [
  {
    num: "08",
    id: "website-content",
    title: "Website Content",
    paragraphs: [
      "The Nirvana Nuts name, logo, product images, packaging designs, text, and other website content belong to Nirvana Nuts or its licensors.",
      "You may not copy, reproduce, or use our content for commercial purposes without our permission.",
    ],
  },
  {
    num: "09",
    id: "website-use",
    title: "Website Use",
    paragraphs: [
      "You agree to use our website only for lawful purposes.",
      "You must not misuse the website, attempt unauthorised access, or use the website for fraudulent activities.",
    ],
  },
];

const FINAL_SECTIONS = [
  {
    num: "11",
    id: "changes",
    title: "Changes to These Terms",
    paragraphs: [
      "We may update these Terms & Conditions when necessary. The latest version will always be available on our website.",
    ],
  },
  {
    num: "12",
    id: "governing-law",
    title: "Governing Law",
    paragraphs: ["These Terms & Conditions are governed by the laws of India."],
  },
];

const TOC_ITEMS = [
  { num: "01", id: "products", label: "Products" },
  { num: "02", id: "orders", label: "Orders" },
  { num: "03", id: "prices-payment", label: "Prices & Payment" },
  { num: "04", id: "shipping-delivery", label: "Shipping & Delivery" },
  { num: "05", id: "cancellation", label: "Cancellation" },
  { num: "06", id: "returns-refunds", label: "Returns & Refunds" },
  { num: "07", id: "allergen-info", label: "Allergen Information" },
  { num: "08", id: "website-content", label: "Website Content" },
  { num: "09", id: "website-use", label: "Website Use" },
  { num: "10", id: "customer-support", label: "Customer Support" },
  { num: "11", id: "changes", label: "Changes to Terms" },
  { num: "12", id: "governing-law", label: "Governing Law" },
];

function LegalCard({ num, id, title, paragraphs }) {
  return (
    <article
      id={id}
      className="scroll-mt-24 bg-[#FFFFFF] border border-[#E8D9C7] hover:border-[#D4B89B] rounded-2xl p-5 sm:p-7 shadow-[0_6px_20px_rgba(45,27,22,0.03)] transition-all duration-200"
    >
      <div className="flex items-center gap-3 mb-3.5">
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#FAF1E6] border border-[#E8D6BE] text-[12px] font-bold text-[#9A3A18] shrink-0">
          {num}
        </span>
        <h2 className="font-sans text-[17px] sm:text-[18.5px] font-bold text-[#2D1B16] tracking-tight">
          {title}
        </h2>
      </div>
      <div className="space-y-3 text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#5C4940] pl-0 sm:pl-11">
        {paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>
    </article>
  );
}

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen bg-[#FFF8EF] text-[#2D1B16] font-sans overflow-x-clip">
      {/* Warm Ivory Hero Header */}
      <header
        className="relative border-b border-[#E8D9C7] py-10 sm:py-12 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            "linear-gradient(125deg, #FFFDF9 0%, #FFF8EF 55%, #F8EBD9 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF1E6] border border-[#E5CFBA] text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18] mb-3.5">
              <Scale size={13} />
              <span>Nirvana Nuts • Legal Policy</span>
            </div>
            <h1 className="font-sans text-[32px] sm:text-[42px] font-bold text-[#2D1B16] tracking-tight leading-[1.12]">
              Terms &amp; <span className="text-[#9A3A18]">Conditions</span>
            </h1>
            <p className="mt-3 text-[14px] sm:text-[15.5px] text-[#5C4940] leading-relaxed">
              By using our website or placing an order with Nirvana Nuts, you
              agree to the following Terms &amp; Conditions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFFFF] border border-[#E8D9C7] text-[12px] font-semibold text-[#2D1B16] shadow-2xs">
              <ShieldCheck size={14} className="text-[#1C633B]" />
              <span>India Jurisdiction</span>
            </span>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8B3516] hover:bg-[#6E2810] text-[#FFFFFF] text-[12.5px] font-semibold transition-colors shadow-xs"
            >
              <span>Need Help?</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Layout: Quick Index Sidebar + Policy Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden xl:block xl:col-span-3 sticky top-24">
            <div className="bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-4 shadow-[0_6px_20px_rgba(45,27,22,0.03)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A3A18] px-2.5 pb-2.5 border-b border-[#F1E6D8] mb-2">
                Sections
              </p>
              <nav className="space-y-0.5">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium text-[#5C4940] hover:bg-[#FAF1E6] hover:text-[#9A3A18] transition-colors"
                  >
                    <span className="text-[11px] font-bold text-[#B86A43]">
                      {item.num}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Policy Cards */}
          <div className="xl:col-span-9 space-y-4">
            {LEGAL_SECTIONS.map((sec) => (
              <LegalCard key={sec.id} {...sec} />
            ))}

            {/* Section 07: Allergen Information */}
            <article
              id="allergen-info"
              className="scroll-mt-24 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-5 sm:p-7 shadow-[0_6px_20px_rgba(45,27,22,0.03)]"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#FAF1E6] border border-[#E8D6BE] text-[12px] font-bold text-[#9A3A18] shrink-0">
                  07
                </span>
                <h2 className="font-sans text-[17px] sm:text-[18.5px] font-bold text-[#2D1B16] tracking-tight">
                  Allergen Information
                </h2>
              </div>

              <div className="sm:pl-11">
                <div className="bg-[#FDF4EA] border border-[#EBD2B4] rounded-xl p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-[#9A3A18] font-bold text-[13.5px] mb-2">
                    <AlertTriangle size={16} />
                    <span>Allergen Notice</span>
                  </div>
                  <div className="space-y-2.5 text-[13.5px] leading-relaxed text-[#5C4940]">
                    <p>
                      Our facility handles{" "}
                      <span className="font-semibold text-[#2D1B16]">
                        tree nuts, sesame, peanuts, soy, and dairy
                      </span>
                      .
                    </p>
                    <p>
                      Although we take care to prevent cross-contact, we cannot
                      guarantee that our products are completely free from
                      traces of these allergens.
                    </p>
                    <p>
                      Please check the product label and ingredients before
                      consuming the product.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {TRAILING_SECTIONS.map((sec) => (
              <LegalCard key={sec.id} {...sec} />
            ))}

            {/* Section 10: Customer Support */}
            <article
              id="customer-support"
              className="scroll-mt-24 bg-[#FFFFFF] border border-[#E8D9C7] rounded-2xl p-5 sm:p-7 shadow-[0_6px_20px_rgba(45,27,22,0.03)]"
            >
              <div className="flex items-center gap-3 mb-3.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#FAF1E6] border border-[#E8D6BE] text-[12px] font-bold text-[#9A3A18] shrink-0">
                  10
                </span>
                <h2 className="font-sans text-[17px] sm:text-[18.5px] font-bold text-[#2D1B16] tracking-tight">
                  Customer Support
                </h2>
              </div>

              <div className="sm:pl-11 space-y-4">
                <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed text-[#5C4940]">
                  For questions about orders, products, delivery, refunds, bulk
                  orders, or other concerns, please contact us:
                </p>

                <div
                  className="rounded-2xl p-5 sm:p-6 text-[#FFF8EF] border border-[#F6BD35]/25 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #3D1608 0%, #2C0F04 100%)",
                  }}
                >
                  <div className="sm:col-span-2 flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#511E0B] border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={15} />
                    </span>
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#F6BD35]">
                        Address
                      </span>
                      <p className="text-[13px] text-[#EBD9C6] leading-relaxed mt-0.5">
                        Vill- Semra Hat, Thana-Turkuliya, Semra (East
                        Champaran), Banjaria, East Champaran – 845435, Bihar,
                        India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#511E0B] border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0">
                      <Phone size={15} />
                    </span>
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#F6BD35]">
                        Phone
                      </span>
                      <a
                        href="tel:917782069184"
                        className="text-[13.5px] text-[#FFF8EF] hover:text-[#F6BD35] transition-colors"
                      >
                        (+91) 778 206 9184
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#511E0B] border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0">
                      <Mail size={15} />
                    </span>
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#F6BD35]">
                        Email
                      </span>
                      <a
                        href="mailto:info@nirvananuts.in"
                        className="text-[13.5px] text-[#FFF8EF] hover:text-[#F6BD35] transition-colors"
                      >
                        info@nirvananuts.in
                      </a>
                    </div>
                  </div>

                  <div className="sm:col-span-2 flex items-start gap-3">
                    <span className="w-8 h-8 rounded-lg bg-[#511E0B] border border-[#F6BD35]/30 text-[#F6BD35] flex items-center justify-center shrink-0">
                      <Globe size={15} />
                    </span>
                    <div>
                      <span className="block text-[10.5px] font-bold uppercase tracking-wider text-[#F6BD35]">
                        Website
                      </span>
                      <a
                        href="https://www.nirvananuts.in"
                        className="text-[13.5px] text-[#FFF8EF] hover:text-[#F6BD35] transition-colors"
                      >
                        www.nirvananuts.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {FINAL_SECTIONS.map((sec) => (
              <LegalCard key={sec.id} {...sec} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
