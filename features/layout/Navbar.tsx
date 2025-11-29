'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, ShoppingBag, MapPin, IceCream, Sun, Moon } from 'lucide-react';

export const Navbar = () => {
  const navLinks = [
    { name: 'Sabores', href: '#sabores', icon: <IceCream size={20} /> },
    { name: 'Sobre', href: '#sobre', icon: <Menu size={20} /> },
    { name: 'Depoimentos', href: '#depoimentos', icon: <ShoppingBag size={20} /> },
    { name: 'Localização', href: '#localizacao', icon: <MapPin size={20} /> },
  ];

  return (
    <div className="drawer">
      <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar bg-base-100/80 dark:bg-base-100/90 backdrop-blur-md fixed top-0 z-50 w-full border-b border-base-200 dark:border-white/5 transition-all duration-300 flex-nowrap">
          <div className="container mx-auto flex flex-nowrap items-center px-2 md:px-4">
            <div className="flex-none lg:hidden">
              <label htmlFor="my-drawer-3" aria-label="open sidebar" className="btn btn-square btn-ghost btn-sm">
                <Menu className="w-6 h-6 text-primary" />
              </label>
            </div>
            <div className="flex-1 px-1 mx-1 min-w-0">
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-32 md:w-48 h-10 md:h-16 shrink-0">
                        <Image src="/logo-transparent.png" alt="Alask Sorvetes" width={192} height={64} className="object-contain w-full h-full object-left" />
                    </div>
                </Link>
            </div>
            <div className="flex-none hidden lg:block">
              <ul className="menu menu-horizontal gap-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="font-medium hover:text-primary focus:text-primary transition-colors">
                        {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex-none ml-1 flex items-center gap-1 md:gap-2 shrink-0">
                {/* Theme Controller */}
                <label className="swap swap-rotate btn btn-ghost btn-circle btn-sm md:btn-md text-primary">
                    {/* this hidden checkbox controls the state */}
                    <input type="checkbox" className="theme-controller" value="dark" />
                    
                    {/* sun icon */}
                    <Sun className="swap-off w-5 h-5 md:w-6 md:h-6" />
                    
                    {/* moon icon */}
                    <Moon className="swap-on w-5 h-5 md:w-6 md:h-6" />
                </label>

                <a href="#localizacao" className="btn btn-primary btn-sm shadow-lg shadow-primary/20 rounded-full font-heading flex items-center gap-2">
                    <MapPin size={16} />
                    <span className="hidden sm:inline">Visitar</span>
                </a>
            </div>
          </div>
        </div>
        {/* Page content here */}
      </div>
      <div className="drawer-side z-50">
        <label htmlFor="my-drawer-3" aria-label="close sidebar" className="drawer-overlay"></label>
        <ul className="menu p-4 w-80 min-h-full bg-base-100 text-base-content gap-2">
            <div className="mb-6 px-4 pt-4 text-center">
                <div className="relative w-48 h-16 mb-2 mx-auto">
                    <Image src="/logo-transparent.png" alt="Alask Sorvetes" fill className="object-contain object-center" />
                </div>
                <p className="text-sm text-base-content/70">O sabor premium do bairro.</p>
            </div>
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="text-lg font-medium py-3 flex items-center gap-3">
                <span className="text-primary">{link.icon}</span>
                {link.name}
              </Link>
            </li>
          ))}
          <div className="divider"></div>
          <li className="mt-auto">
             <a href="https://wa.me/551938836207" target="_blank" className="btn btn-secondary w-full text-secondary-content shadow-lg">
                Peça pelo WhatsApp
             </a>
          </li>
        </ul>
      </div>
    </div>
  );
};
