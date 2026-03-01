export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Invoice Generator",
  description: "Professional invoice generation and management system.",
  navItems: [
    {
      label: "Dashboard",
      href: "/dashboard",
    },
    {
      label: "Invoices",
      href: "/invoices",
    },
    {
      label: "Customers",
      href: "/customers",
    },
    {
      label: "Companies",
      href: "/profile",
    },
  ],
  navMenuItems: [
    {
      label: "Dashboard",
      href: "/dashboard",
    },
    {
      label: "Invoices",
      href: "/invoices",
    },
    {
      label: "Customers",
      href: "/customers",
    },
    {
      label: "Companies",
      href: "/profile",
    },
  ],
  links: {
    github: "https://github.com/ufcenterxyz/invoice-app",
  },
};
