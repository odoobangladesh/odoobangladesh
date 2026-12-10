export const siteConfig = {
  name: "Odoo Bangladesh",
  shortName: "Odoo Bangladesh",
  domain: "odoobangladesh.com",
  siteUrl: "https://odoobangladesh.com",
  description:
    "Bangladesh’s independent Odoo ERP learning and community portal: implementation guides, industry pages, training, packages, and consultation paths.",
  contactEmail: "hello@odoobangladesh.com",
  /** Practice CRM lead source tag required by the 2027 domain strategy. */
  leadSource: "odoobangladesh.com",
  /**
   * Operator config. Direction C guidelines §4 require the legal name in the footer and
   * on package / consultation / lead pages; keep sister-site URLs out of nav.
   */
  operator: {
    name: "Binary Quest Limited",
    url: "https://odoobangladesh.com/",
    odooPartnerUrl: "https://odoobangladesh.com/packages",
    email: "hello@odoobangladesh.com",
    phone: "+880 2 9350383",
    whatsappE164: "8801937091332",
    address: "245/2 New Circular Road, Malibagh, Dhaka, Bangladesh",
    blurb:
      "Odoo Bangladesh operates this portal and delivers Odoo implementation, migration, training, and care plans in Bangladesh.",
  },
  sisterSites: {
    binaryquest: {
      label: "Odoo Bangladesh",
      url: "https://odoobangladesh.com/",
      purpose: "Internal sister brand — not linked from public UI",
    },
    erpbangladesh: {
      label: "ERP Bangladesh",
      url: "https://erpbangladesh.com/",
      purpose: "Early-stage ERP education when buyers have not chosen Odoo yet",
    },
  },
  social: {
    whatsapp: "https://wa.me/8801937091332",
    linkedin: "https://www.linkedin.com/company/binaryquest",
    facebook: "https://www.facebook.com/binaryquest",
  },
} as const;
