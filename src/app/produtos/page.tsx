import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowUpRight, Filter } from "lucide-react";

export default function ProdutosPage() {
  const products = [
    { title: "Lixadeira Brushless Roto-Orbital ROTO-5e", category: "Lixadeiras", desc: "Motor Brushless 400W. 5mm de órbita para acabamento perfeito. Controle digital." },
    { title: "Lixadeira Teto e Parede LX-E", category: "Lixadeiras", desc: "Braço extensível, iluminação LED 360º. Aspiração integrada e robustez industrial." },
    { title: "Máquina Airless Aplicação de Massa D-20", category: "Airless", desc: "Alta vazão para massa corrida e tintas pesadas. Produtividade extrema." },
    { title: "Máquina Airless Aplicação de Massa D-20G", category: "Airless", desc: "Motor a gasolina para locais sem energia. Força bruta independente." },
    { title: "Aspirador Industrial NA-30L", category: "Aspiração", desc: "Limpeza automática de filtro. Sincronização direta com lixadeiras." },
    { title: "Misturador Elétrico M-160", category: "Acessórios", desc: "Torque elevado para massas densas e argamassas. Dupla engrenagem." },
  ];

  return (
    <div className="flex flex-col flex-1 w-full min-h-screen pt-32 pb-20 font-sans transition-colors duration-300" style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}>
      
      {/* Header Produtos (Floating Card) */}
      <section className="container mx-auto px-4 md:px-6 mb-16">
        <div 
          className="rounded-2xl md:rounded-[40px] p-8 md:p-20 shadow-2xl border relative overflow-hidden transition-colors duration-300"
          style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        >
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[var(--color-nauber-primary)] to-transparent opacity-20 blur-[100px]"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-12">
            <div>
              <div 
                className="backdrop-blur-md border text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full mb-8 w-fit transition-colors duration-300"
                style={{ backgroundColor: "rgba(255,255,255,0.05)", borderColor: "var(--card-border)", color: "var(--muted)" }}
              >
                Equipamentos Profissionais
              </div>
              <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6" style={{ color: "var(--foreground)" }}>
                Linha de <br/><span className="text-[var(--color-nauber-primary)]">Produção.</span>
              </h1>
            </div>
            <p className="max-w-md text-lg md:text-xl font-medium pb-2" style={{ color: "var(--muted)" }}>
              Catálogo técnico de soluções projetadas com exclusividade para o setor da construção civil e indústria pesada.
            </p>
          </div>
        </div>
      </section>

      {/* Catálogo Grid */}
      <section className="container mx-auto px-4 md:px-6 mb-24">
        
        {/* Filters (Soft Pills) */}
        <div 
          className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6 rounded-2xl md:rounded-[40px] p-6 shadow-xl border transition-colors duration-300"
          style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        >
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <Button variant="default" className="rounded-full shadow-md font-black tracking-widest uppercase text-xs px-8 h-12">Todos</Button>
            {["Airless", "Lixadeiras", "Aspiradores"].map((cat) => (
              <Button 
                key={cat}
                variant="outline" 
                className="rounded-full font-bold tracking-widest uppercase text-xs px-8 h-12 border-transparent hover:text-white hover:bg-[var(--color-nauber-primary)] transition-colors"
                style={{ backgroundColor: "var(--section-alt)", color: "var(--muted)" }}
              >
                {cat}
              </Button>
            ))}
          </div>
          <Button variant="ghost" className="rounded-full font-bold uppercase tracking-wider text-xs gap-2 transition-colors" style={{ color: "var(--muted)" }}>
            <Filter className="w-4 h-4"/> Especificação Técnica
          </Button>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((item, i) => (
            <div 
              key={i} 
              className="group rounded-xl md:rounded-[32px] p-8 shadow-xl hover:shadow-2xl hover:shadow-[var(--color-nauber-primary)]/20 transition-all duration-300 flex flex-col justify-between cursor-pointer border hover:-translate-y-2"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <div className="mb-6">
                <span className="bg-[var(--color-nauber-primary)]/10 text-[var(--color-nauber-primary)] font-black text-[10px] uppercase tracking-widest px-4 py-2 rounded-full mb-6 inline-block">
                  {item.category}
                </span>
                
                <div 
                  className="aspect-[4/3] rounded-xl flex items-center justify-center mb-8 relative pt-4 overflow-hidden border transition-colors duration-300"
                  style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)" }}
                >
                  <div 
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-inner border transition-colors duration-300"
                    style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--muted)" }}
                  >
                    Foto
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent transition-opacity group-hover:opacity-20 opacity-0 md:opacity-10"></div>
                  <div className="absolute right-4 bottom-4 w-10 h-10 bg-[var(--color-nauber-primary)] rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
                
                <h3 className="font-black text-xl md:text-2xl uppercase leading-snug tracking-tighter mb-4 group-hover:text-[var(--color-nauber-primary)] transition-colors" style={{ color: "var(--foreground)" }}>
                  {item.title}
                </h3>
                <p className="font-medium text-sm leading-relaxed line-clamp-3" style={{ color: "var(--muted)" }}>
                  {item.desc}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t flex items-center justify-between" style={{ borderColor: "var(--card-border)" }}>
                <span className="font-bold uppercase text-xs tracking-widest inline-flex items-center gap-2 group-hover:text-[var(--color-nauber-primary)] transition-colors" style={{ color: "var(--muted)" }}>
                  Ficha Técnica <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </span>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* CTA Bottom */}
      <section className="container mx-auto px-4 md:px-6 mb-12">
        <div className="bg-[var(--color-nauber-primary)] rounded-2xl md:rounded-[48px] p-12 md:p-16 text-center text-white shadow-2xl shadow-[var(--color-nauber-primary)]/20">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8">Necessita da Linha Completa?</h2>
          <Button size="lg" variant="secondary" className="uppercase tracking-widest font-black h-16 px-12 shadow-2xl shadow-black/20 bg-black text-white hover:bg-[#111] border border-white/10 rounded-full">
            Acessar Catálogo em PDF
          </Button>
        </div>
      </section>

    </div>
  );
}
