import { Button } from "@/components/ui/button";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { FeaturedCarousel } from "@/components/home/featured-carousel";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredProducts = [
  {
    name: "Lixadeira Brushless Roto-Orbital Nauber ROTO-5e",
    image: "/highlights/roto-5e.webp",
    href: "/produtos",
  },
  {
    name: "Lixadeira Nauber Teto e Parede LX-E",
    image: "/highlights/lx-e.webp",
    href: "/produtos",
  },
  {
    name: "Máquina Airless Nauber Aplicação de Massa D-20",
    image: "/highlights/d-20.webp",
    href: "/produtos",
  },
  {
    name: "Máquina Airless Nauber Aplicação de Massa D-20G",
    image: "/highlights/d-20g.webp",
    href: "/produtos",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full min-h-screen font-sans">

      {/* ─── SECTION 1: Hero Carousel ─── */}
      <section className="pt-32 pb-20 transition-colors duration-300" style={{ backgroundColor: "var(--background)" }}>
        <div className="container mx-auto px-4 md:px-6">
          <HeroCarousel />
        </div>
      </section>

      {/* ─── SECTION 2: DESTAQUES ─── */}
      <section className="py-24 relative transition-colors duration-300" style={{ backgroundColor: "var(--section-alt)" }}>
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "url('/others/bg-destaques.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            maskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
              Destaques
            </h2>
            <p className="mt-4 font-medium text-lg" style={{ color: "var(--muted)" }}>
              Os equipamentos mais procurados do mercado de alta performance.
            </p>
          </div>
          <div className="px-8">
            <FeaturedCarousel products={featuredProducts} />
          </div>
        </div>
      </section>

      {/* ─── SECTION 3: NAUBER PRO ─── */}
      <section className="py-24 transition-colors duration-300" style={{ backgroundColor: "var(--background)" }}>
        <div className="container mx-auto px-4 md:px-6">
          <div
            className="relative w-full rounded-2xl md:rounded-[40px] overflow-hidden shadow-2xl shadow-black/30 min-h-[400px] border"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
          >
            <div className="absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/others/bg-revenda.png"
                alt="Background Revenda"
                className="absolute inset-0 w-full h-full object-cover opacity-40"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 p-12 md:p-20">
              <div className="flex flex-col items-start max-w-lg">
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 text-zinc-300 text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full mb-8">
                  Conheça o Sistema
                </div>
                <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-[0.85] mb-6">
                  NAUBER <span className="text-[var(--color-nauber-primary)]">PRO</span>
                </h2>
                <p className="text-zinc-400 text-xl font-medium mb-10 leading-relaxed">
                  Acesse uma revenda Nauber Pro agora. Encontre o revendedor mais próximo de você.
                </p>
                <Link href="https://www.nauber.com.br/nauber-pro/" target="_blank">
                  <Button size="lg" className="h-16 px-12 text-lg uppercase tracking-widest rounded-full shadow-2xl shadow-[var(--color-nauber-primary)]/30">
                    Acessar Revenda <ArrowRight className="ml-3 w-5 h-5" />
                  </Button>
                </Link>
              </div>

              <div className="hidden md:flex items-center justify-center flex-shrink-0">
                <Image
                  src="/others/logo-revenda.png"
                  alt="Nauber PRO Logo"
                  width={280}
                  height={120}
                  className="object-contain opacity-75"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: PROFISSIONAIS ─── */}
      <section className="py-24 transition-colors duration-300" style={{ backgroundColor: "var(--section-alt)" }}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative w-full rounded-2xl md:rounded-[40px] overflow-hidden shadow-2xl shadow-black/50 min-h-[500px]">
            <div className="absolute inset-0 z-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/others/profissionais-bg.webp"
                alt="Nós Somos Profissionais"
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/70" />
            </div>

            <div className="relative z-10 p-12 md:p-24 text-center">
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-tight mb-8">
                Nós Somos <span className="text-[var(--color-nauber-primary)]">Profissionais</span>
              </h2>
              <p className="text-xl md:text-2xl font-medium text-zinc-300 max-w-4xl mx-auto mb-16 leading-relaxed">
                Os equipamentos e acessórios Nauber são produzidos sob total supervisão de qualidade,
                sendo que 100% dos equipamentos são testados antes do envio para nossos clientes,
                garantindo dessa forma a qualidade final, e a satisfação de compra através de
                equipamentos de ponta.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {[
                  "Pós venda que só a Nauber tem",
                  "Melhor custo benefício",
                  "Qualidade",
                  "Equipamentos Profissionais",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="bg-white/5 backdrop-blur-md rounded-[32px] p-8 border border-white/10 hover:bg-white/10 transition-colors flex flex-col items-center text-center"
                  >
                    <CheckCircle2 className="w-10 h-10 text-[var(--color-nauber-accent)] mb-5" />
                    <h3 className="text-lg font-black uppercase tracking-wider text-white">{item}</h3>
                  </div>
                ))}
              </div>

              <Link href="/empresa">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-16 px-12 text-lg uppercase tracking-widest rounded-full border-white/20 text-white hover:bg-white/10 backdrop-blur-sm bg-white/5"
                >
                  Saiba Mais
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: CATEGORIAS ─── */}
      <section className="py-24 transition-colors duration-300" style={{ backgroundColor: "var(--background)" }}>
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              href="/produtos"
              className="group relative overflow-hidden rounded-xl md:rounded-[32px] border shadow-xl shadow-black/30 hover:shadow-[var(--color-nauber-primary)]/20 transition-all duration-300 hover:-translate-y-2"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <div className="p-12 md:p-16 flex flex-col justify-end relative z-10 min-h-[320px]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-0" />
                <div className="relative z-10">
                  <span className="bg-[var(--color-nauber-primary)]/20 text-[var(--color-nauber-primary)] font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-6 inline-block border border-[var(--color-nauber-primary)]/30">
                    Categoria
                  </span>
                  <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-tight group-hover:text-[var(--color-nauber-accent)] transition-colors">
                    Construção Civil
                  </h3>
                </div>
              </div>
            </Link>

            <Link
              href="/produtos"
              className="group relative overflow-hidden rounded-xl md:rounded-[32px] border shadow-xl shadow-black/30 hover:shadow-[var(--color-nauber-primary)]/20 transition-all duration-300 hover:-translate-y-2"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <div className="p-12 md:p-16 flex flex-col justify-end relative z-10 min-h-[320px]">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-0" />
                <div className="relative z-10">
                  <span className="bg-[var(--color-nauber-accent)]/20 text-[var(--color-nauber-accent)] font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full mb-6 inline-block border border-[var(--color-nauber-accent)]/30">
                    Categoria
                  </span>
                  <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-tight group-hover:text-[var(--color-nauber-accent)] transition-colors">
                    Linha Industrial
                  </h3>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
