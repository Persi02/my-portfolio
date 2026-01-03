"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t py-12 rounded-t-sm border-x bg-gray-100 dark:bg-gray-900 ">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start space-y-2">
          <h2 className="text-2xl font-bold flex gap-2">
            Persi
            <span className="bg-secondary h-4 w-4 rounded-full self-end"></span>
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Développeur Web – Next.js, React, Tailwind CSS
          </p>
        </div>

        {/* Contact infos */}
        <div className="flex flex-col space-y-3 ">
          <a
            href="mailto:andriamananandroh@gmail.com"
            className="flex items-center gap-2 hover:text-primary transition"
          >
            <Mail size={20} /> <span>andriamananandroh@gmail</span>
          </a>
          <a
            href="tel:+261346810380"
            className="flex items-center gap-2 hover:text-primary transition"
          >
            <Phone size={20} /> <span>+261 34 68 103 80</span>
          </a>
          <div className="flex items-center gap-2">
            <MapPin size={20} /> <span>Antananarivo, Madagascar</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-4 md:mt-0">
          © 2025 Herinjaka. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
