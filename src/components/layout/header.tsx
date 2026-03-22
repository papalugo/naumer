"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Moon, Sun, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useTheme } from "@/components/theme-provider";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="fixed top-6 inset-x-0 z-50 flex justify-center w-full pointer-events-none px-4">
      <header
        className="pointer-events-auto w-full max-w-5xl rounded-full backdrop-blur-md border shadow-2xl shadow-black/40 transition-colors duration-300"
        style={{
          backgroundColor: "var(--header-bg)",
          borderColor: "var(--header-border)",
          color: "var(--header-text)",
        }}
      >
        <div className="flex h-14 md:h-16 items-center justify-between px-4 md:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/others/logo-inline.svg"
              alt="Nauber Logo"
              width={180}
              height={46}
              className={`h-8 w-auto object-contain transition-all duration-300 ${isDark ? "brightness-100" : "brightness-0"}`}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center gap-8 text-sm font-semibold tracking-wide">
            {[
              { label: "Empresa", href: "/empresa" },
              { label: "Produtos", href: "/produtos" },
              { label: "Assistência", href: "/assistencias" },
              { label: "Contato", href: "/contato" },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-[var(--color-nauber-accent)]"
                style={{ color: "var(--header-text)" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-black/10 h-9 w-9"
              style={{ color: "var(--header-text)" }}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Login */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex hover:bg-black/10 h-10 w-10"
              style={{ color: "var(--header-text)" }}
            >
              <User className="h-5 w-5" />
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label={isDark ? "Mudar para tema claro" : "Mudar para tema escuro"}
              title={isDark ? "Tema claro" : "Tema escuro"}
              className="hover:bg-black/10 h-10 w-10 transition-all duration-300"
              style={{ color: "var(--header-text)" }}
            >
              {isDark ? (
                <Sun className="h-5 w-5 text-[var(--color-nauber-accent)]" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>

            {/* NAUBER PRO */}
            <Button
              className="hidden sm:flex font-bold rounded-full bg-[var(--color-nauber-primary)] text-white hover:bg-[#096617]"
              size="sm"
            >
              NAUBER PRO
            </Button>

            {/* Mobile menu */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-black/10 h-10 w-10"
              style={{ color: "var(--header-text)" }}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
