import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full px-4 pb-6 pt-24 mt-auto transition-colors duration-300" style={{ backgroundColor: "var(--background)" }}>
      <div 
        className="container mx-auto max-w-7xl border rounded-2xl md:rounded-[40px] shadow-2xl shadow-black/20 overflow-hidden transition-all duration-300"
        style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)", color: "var(--muted)" }}
      >
        <div className="px-8 md:px-16 pt-16 md:pt-20 pb-12 md:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
            
            {/* Brand */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="font-black text-5xl md:text-7xl tracking-tighter leading-none mb-6" style={{ color: "var(--foreground)" }}>
                  <span className="text-[var(--color-nauber-accent)]">N</span>AUBER<span className="text-[var(--color-nauber-primary)]">.</span>
                </h2>
                <p className="max-w-sm text-base md:text-lg font-medium leading-relaxed" style={{ color: "var(--muted)" }}>
                  Equipamentos profissionais de alta performance para construção civil e indústria.
                </p>
              </div>
              
              <div className="mt-12 space-y-4">
                <a href="mailto:contato@nauber.com" className="group flex items-center gap-4 font-bold hover:text-[var(--color-nauber-accent)] transition-colors w-fit" style={{ color: "var(--foreground)" }}>
                  <div 
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center group-hover:bg-[var(--color-nauber-primary)] transition-colors border"
                    style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--muted)" }}
                  >
                    <Mail className="w-4 h-4 md:w-5 md:h-5 group-hover:text-white" />
                  </div>
                  contato@nauber.com
                </a>
                <a href="tel:+554733745969" className="group flex items-center gap-4 font-bold hover:text-[var(--color-nauber-accent)] transition-colors w-fit" style={{ color: "var(--foreground)" }}>
                  <div 
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center group-hover:bg-[var(--color-nauber-primary)] transition-colors border"
                    style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--muted)" }}
                  >
                    <Phone className="w-4 h-4 md:w-5 md:h-5 group-hover:text-white" />
                  </div>
                  +55 (47) 3374-5969
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-12 lg:pl-16">
              {[
                {
                  title: "Plataforma",
                  links: [
                    { name: "A Empresa", href: "/empresa" },
                    { name: "Produtos", href: "/produtos" },
                    { name: "Assistências", href: "/assistencias" },
                  ]
                },
                {
                  title: "Suporte",
                  links: [
                    { name: "Fale Conosco", href: "/contato" },
                    { name: "Garantia", href: "/produtos" },
                  ]
                }
              ].map((section) => (
                <div key={section.title} className="flex flex-col space-y-6 md:space-y-8">
                  <h3 className="font-bold tracking-widest text-xs uppercase opacity-50">
                    {section.title}
                  </h3>
                  <ul className="space-y-4 font-bold text-sm">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link href={link.href} className="hover:text-[var(--color-nauber-primary)] transition-colors" style={{ color: "var(--foreground)" }}>
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="flex flex-col space-y-6 md:space-y-8">
                <h3 className="font-bold tracking-widest text-xs uppercase opacity-50">
                  Matriz
                </h3>
                <div className="text-sm font-bold leading-relaxed" style={{ color: "var(--muted)" }}>
                  <p className="mb-2" style={{ color: "var(--foreground)" }}>Nauber Máquinas</p>
                  <p>Rua Mal. Castelo Branco, 2477</p>
                  <p>Centro, Schroeder - SC</p>
                  <p>CEP: 89275-000</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div 
          className="border-t px-8 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold rounded-b-2xl md:rounded-b-[40px] transition-colors duration-300"
          style={{ backgroundColor: "rgba(0,0,0,0.02)", borderColor: "var(--card-border)", color: "var(--muted)" }}
        >
          <p>&copy; {new Date().getFullYear()} Nauber Máquinas e Equipamentos.</p>
          <div className="flex gap-8">
            <Link href="/" className="hover:text-[var(--color-nauber-primary)] transition-colors">Privacidade</Link>
            <Link href="/" className="hover:text-[var(--color-nauber-primary)] transition-colors">Termos</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
