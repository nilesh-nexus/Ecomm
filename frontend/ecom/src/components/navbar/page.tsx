"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import LogoComponent from "@component/logo/page";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { BsCart4 } from "react-icons/bs";
import { useCartStore } from "@/stores/useCartStores";
import useFromStore from "@/hooks/useFromStore";
import axios from "axios";
import UserSection from "../UserSection";
import { useAuthStore } from "@/stores/useUserAuth";
import Spinner from "@/components/Spinner";

export default function Navbar() {
  const { isAuthenticated, user } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalItem = useFromStore(useCartStore, (state) => state.totalItem);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "auto";
  }, [isMobileMenuOpen]);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const { data } = await axios("http://localhost:5000/category");
        setCategories(data.result);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchCategories();
  }, []);

  return (
    <header className="relative w-full bg-teal-900 text-white shadow-md">
      <nav className="px-4 flex items-center justify-between py-3">
        <div>
          <Link href="/">
            <LogoComponent />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {loading ? (
            <Spinner />
          ) : (
            <ul className="flex gap-6">
              {categories?.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/category/${item.slug}`}
                    className="hover:text-yellow-400 transition"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/cart" className="relative flex items-center">
            <BsCart4 size={22}/> 
            <div className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold"> 
                {totalItem} 
            </div>
          </Link>

          {isAuthenticated ? (
            <UserSection user={user} />
          ) : (
            <Link href="/login">
              <FaUser size={24} className="text-white" />
            </Link>
          )}
        </div>

        <div className="md:hidden flex items-center gap-4">
          <Link
            href="/cart"
            onClick={() => setIsMobileMenuOpen(false)}
            className="relative"
          >
            <BsCart4 size={22}/> 
            <div className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold"> 
                {totalItem} 
            </div>
          </Link>
          <button onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? (
              <AiOutlineClose size={28} />
            ) : (
              <AiOutlineMenu size={28} />
            )}
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-teal-700 px-4 pb-4 z-[999] animate-slideDown">
          <ul className="flex flex-col gap-4 py-4">
            {categories?.map((item) => (
              <li key={item.id}>
                <Link
                  className="hover:text-yellow-400 transition"
                  href={`/category/${item.slug}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              {isAuthenticated ? (
                <UserSection user={user} />
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <FaUser /> Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
