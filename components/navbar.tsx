'use client'

import { useState } from 'react'
import Image from "next/image";
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { label: 'الرئيسية', href: '/' },
    { label: 'الجامعات', href: '/universities' },
    { label: 'كيفية التقديم', href: '/how-it-works' },
    { label: 'المدونة', href: '/blog' },
    { label: 'من نحن', href: '/about' },
    { label: 'اتصل بنا', href: '/contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
         <Link href="/" className="flex items-center">
  <Image
    src="https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQJFR_dtRLnCDCVtlvQ-RSUk2qTINX9C8SN1Re89WTvFrgcy3VV"
    alt="Iris Logo"
    width={60}
    height={50}
    className="object-contain"
    priority
  />
</Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button and Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link href="/apply" className="hidden sm:block">
              <Button size="sm" className="bg-secondary hover:bg-secondary/90">
                ابدأ التقديم
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="/apply" className="block sm:hidden">
                <Button size="sm" className="w-full bg-secondary hover:bg-secondary/90">
                  ابدأ التقديم
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
