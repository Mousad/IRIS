'use client'

import Link from 'next/link'
import { MessageCircle, Mail, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#1e40af] text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 py-8">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-bold text-lg">
            
              IRIS

            </div>
            <p className="text-sm text-primary-foreground/80">
              منصة تعليمية متخصصة لطلاب السودان الراغبين في الالتحاق بالجامعات المصرية
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-sm">الروابط السريعة</h4>
            <Link href="/" className="text-sm hover:text-primary-foreground/80 transition-colors">الرئيسية</Link>
            <Link href="/universities" className="text-sm hover:text-primary-foreground/80 transition-colors">الجامعات</Link>
            <Link href="/blog" className="text-sm hover:text-primary-foreground/80 transition-colors">المدونة</Link>
            <Link href="/how-it-works" className="text-sm hover:text-primary-foreground/80 transition-colors">كيفية التقديم</Link>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold text-sm">الشركة</h4>
            <Link href="/about" className="text-sm hover:text-primary-foreground/80 transition-colors">من نحن</Link>
            <Link href="/contact" className="text-sm hover:text-primary-foreground/80 transition-colors">اتصل بنا</Link>
            <a href="/" className="text-sm hover:text-primary-foreground/80 transition-colors">سياسة الخصوصية</a>
            <a href="/" className="text-sm hover:text-primary-foreground/80 transition-colors">شروط الاستخدام</a>
          </div>

          {/* Contact */}
          
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/20 py-2 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
          <p>© {currentYear} iris.edu. جميع الحقوق محفوظة.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">Facebook</a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">Twitter</a>
            <a href="#" className="hover:text-primary-foreground/80 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
