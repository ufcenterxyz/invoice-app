'use client';

import NextLink from "next/link";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { Logo } from "@/components/icons";
import { AuthModal } from "@/components/auth-modal";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { data: session } = useSession();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [callbackUrl, setCallbackUrl] = useState("/dashboard");

  const handleProductClick = (e: React.MouseEvent, href: string) => {
    if (!session) {
      e.preventDefault();
      setCallbackUrl(href);
      setIsAuthModalOpen(true);
    }
  };

  return (
    <footer className="w-full border-t border-default-200 dark:border-default-800 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <NextLink href="/" className="flex items-center gap-2 mb-4">
              <Logo />
              <span className="font-bold text-lg">Invoice Generator</span>
            </NextLink>
            <p className="text-sm text-default-600 dark:text-default-400">
              Professional invoicing made simple for modern businesses.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-bold mb-4 text-sm">Product</h3>
            <ul className="space-y-2">
              <li>
                <NextLink
                  href="/dashboard"
                  onClick={(e) => handleProductClick(e, '/dashboard')}
                  className="text-sm text-default-600 dark:text-default-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
                >
                  Dashboard
                </NextLink>
              </li>
              <li>
                <NextLink
                  href="/invoices"
                  onClick={(e) => handleProductClick(e, '/invoices')}
                  className="text-sm text-default-600 dark:text-default-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
                >
                  Invoices
                </NextLink>
              </li>
              <li>
                <NextLink
                  href="/customers"
                  onClick={(e) => handleProductClick(e, '/customers')}
                  className="text-sm text-default-600 dark:text-default-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors cursor-pointer"
                >
                  Customers
                </NextLink>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold mb-4 text-sm">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-default-600 dark:text-default-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-default-600 dark:text-default-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-default-600 dark:text-default-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center md:text-left">
          <p className="text-sm text-default-600 dark:text-default-400">
            © {currentYear} Invoice Generator. All rights reserved.
          </p>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        callbackUrl={callbackUrl}
      />
    </footer>
  );
}
