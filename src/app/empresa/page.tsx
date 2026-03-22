import { CheckCircle2, Factory } from "lucide-react";
import Image from "next/image";

export default function EmpresaPage() {
  return (
    <div className="flex flex-col flex-1 w-full min-h-screen pt-32 pb-20 font-sans transition-colors duration-300" style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}>
      
      {/* Hero Empresa Floating Container */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div 
          className="w-full rounded-2xl md:rounded-[48px] p-8 md:p-24 shadow-2xl border relative overflow-hidden transition-colors duration-300"
          style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        >
          <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-nauber-primary)] to-transparent opacity-10 blur-[80px]"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-8">
              <div 
                className="backdrop-blur-md border text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full mb-10 w-fit transition-colors duration-300"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", borderColor: "var(--card-border)", color: "var(--muted)" }}
              >
                Sobre a Empresa
              </div>
              
              <h1 className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-10" style={{ color: "var(--foreground)" }}>
                NOSSA <br />
                <span className="text-[var(--color-nauber-primary)]">BASE.</span>
              </h1>
              
              <div 
                className="backdrop-blur-sm border p-6 md:p-8 rounded-xl md:rounded-[32px] transition-colors duration-300"
                style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)" }}
              >
                <p className="text-lg md:text-2xl font-medium leading-relaxed border-l-4 border-[var(--color-nauber-primary)] pl-6" style={{ color: "var(--muted)" }}>
                  Produzimos equipamentos sob total supervisão de qualidade. 100% das máquinas são rigorosamente testadas.
                </p>
              </div>
            </div>
            
            <div className="lg:col-span-4 hidden lg:flex items-center justify-center opacity-20">
              <Factory className="w-full h-auto text-[var(--color-nauber-primary)] scale-125 transition-colors duration-300" />
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        <div className="bg-[var(--color-nauber-primary)] rounded-2xl md:rounded-[48px] p-12 md:p-24 shadow-2xl shadow-[var(--color-nauber-primary)]/20 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20"></div>
          
          <div className="relative z-10 mb-16 md:mb-20 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight">Nós Somos Profissionais</h2>
            <p className="mt-8 text-lg md:text-xl font-bold text-white/90">
              Garantimos a qualidade final e a satisfação de compra através de equipamentos de ponta.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Pós-venda Único", desc: "Suporte e reposição em todo território nacional." },
              { title: "Custo x Benefício", desc: "Performance de marcas globais." },
              { title: "Qualidade Afirmada", desc: "Equipamentos que resistem ao teste do tempo." },
              { title: "100% Profissional", desc: "Projetadas para uso contínuo puro." }
            ].map((pillar, i) => (
              <div key={i} className="bg-black/20 backdrop-blur-md rounded-xl md:rounded-[32px] p-8 md:p-10 border border-white/10 hover:bg-black/30 transition-colors flex flex-col items-center text-center">
                <CheckCircle2 className="w-10 h-10 md:w-12 md:h-12 text-[#fae013] mb-6" />
                <h3 className="text-lg md:text-xl font-black uppercase tracking-widest mb-4 text-white">{pillar.title}</h3>
                <p className="text-white/80 font-medium leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sede Matriz */}
      <section className="container mx-auto px-4 md:px-6 mb-12">
        <div 
          className="rounded-2xl md:rounded-[48px] p-8 md:p-20 shadow-xl border transition-colors duration-300"
          style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div 
              className="aspect-square rounded-xl md:rounded-[40px] border flex flex-col items-center justify-center p-8 relative overflow-hidden shadow-inner transition-colors duration-300"
              style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)" }}
            >
              <div 
                className="w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center font-bold mb-4 transition-colors duration-300"
                style={{ backgroundColor: "var(--background)", color: "var(--muted)" }}
              >
                FOTO NBR
              </div>
              <div className="absolute bottom-6 md:bottom-8 left-6 md:left-8 right-6 md:right-8 bg-black/80 backdrop-blur-lg border border-white/10 p-5 md:p-6 rounded-xl md:rounded-[24px] shadow-xl text-center">
                <p className="font-black text-white uppercase text-sm md:text-base">Sede Operacional Nauber</p>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div 
                className="border font-bold uppercase tracking-widest text-[10px] md:text-xs px-6 py-2 rounded-full w-fit mb-8 transition-colors duration-300"
                style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--muted)" }}
              >
                Nossa Base
              </div>
              <h2 className="text-3xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-tight" style={{ color: "var(--foreground)" }}>
                Matriz <br/><span className="text-[var(--color-nauber-primary)]">Schroeder, SC.</span>
              </h2>
              
              <div className="space-y-6 text-lg md:text-xl font-medium leading-relaxed mb-12" style={{ color: "var(--muted)" }}>
                <p>
                  Nossa matriz técnica e operacional está localizada em Schroeder, Santa Catarina. Daqui projetamos, testamos e distribuímos as soluções em pintura mecanizada (Airless) e lixadeiras.
                </p>
              </div>

              <div 
                className="border p-8 md:p-10 rounded-xl md:rounded-[32px] shadow-2xl transition-colors duration-300"
                style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)" }}
              >
                <p className="font-black text-[var(--color-nauber-accent)] uppercase tracking-widest mb-4">Dados Matriz Administrativa</p>
                <div className="space-y-1" style={{ color: "var(--foreground)" }}>
                  <p className="font-bold text-base md:text-lg">Rua Mal. Castelo Branco, 2477 Centro</p>
                  <p className="font-bold text-base md:text-lg">Schroeder - SC | CEP: 89275-000</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
