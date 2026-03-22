import { Button } from "@/components/ui/button";
import { MapPin, Phone, Search, Headphones } from "lucide-react";

export default function AssistenciaPage() {
  const regions = [
    { city: "Joinville, SC", name: "Nauber Tech - Matriz", phone: "(47) 3374-5969" },
    { city: "Schroeder, SC", name: "Central de Assistência", phone: "(47) 99621-0018" },
    { city: "São Paulo, SP", name: "SP Tech Service", phone: "(11) 99999-0000" },
    { city: "Curitiba, PR", name: "PR Máquinas", phone: "(41) 8888-8888" },
    { city: "Rio de Janeiro, RJ", name: "RJ Airless", phone: "(21) 7777-7777" },
    { city: "Belo Horizonte, MG", name: "MG Equipamentos", phone: "(31) 6666-6666" },
  ];

  return (
    <div className="flex flex-col flex-1 w-full min-h-screen pt-32 pb-20 font-sans transition-colors duration-300" style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}>
      
      {/* Header Assistência */}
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
                Suporte Técnico
              </div>
              <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6" style={{ color: "var(--foreground)" }}>
                Assistência <br/><span className="text-[var(--color-nauber-primary)]">Técnica.</span>
              </h1>
            </div>
            <p className="max-w-md text-lg md:text-xl font-medium pb-2" style={{ color: "var(--muted)" }}>
              Encontre a rede autorizada Nauber mais próxima de você para manutenção e peças originais.
            </p>
          </div>
        </div>
      </section>

      {/* Busca e Lista */}
      <section className="container mx-auto px-4 md:px-6 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-4 space-y-8">
            <div 
              className="rounded-2xl md:rounded-[32px] p-8 shadow-xl border transition-colors duration-300"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-6" style={{ color: "var(--foreground)" }}>Buscar por Cidade</h2>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Ex: Joinville..."
                  className="w-full h-14 border px-6 pl-12 focus:outline-none focus:border-[var(--color-nauber-primary)] transition-colors rounded-full font-medium" 
                  style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "var(--muted)" }} />
              </div>
            </div>

            <div 
              className="rounded-2xl md:rounded-[32px] p-8 shadow-xl border bg-[var(--color-nauber-primary)] text-white"
            >
              <Headphones className="w-12 h-12 mb-6" />
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">Suporte Remoto</h3>
              <p className="font-medium mb-8 text-white/90">Dúvidas técnicas sobre operação e setup de máquinas? Fale direto com a fábrica.</p>
              <Button size="lg" variant="secondary" className="w-full rounded-full font-black uppercase tracking-widest bg-white text-[var(--color-nauber-primary)] hover:bg-zinc-100">
                Chamar no Whats
              </Button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {regions.map((region, i) => (
              <div 
                key={i}
                className="group rounded-xl md:rounded-[32px] p-8 border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
              >
                <div 
                  className="flex items-center gap-4 mb-6 pb-6 border-b"
                  style={{ borderColor: "var(--card-border)" }}
                >
                  <MapPin className="w-6 h-6 text-[var(--color-nauber-accent)]" />
                  <span className="font-bold text-sm uppercase tracking-widest" style={{ color: "var(--muted)" }}>{region.city}</span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter mb-2" style={{ color: "var(--foreground)" }}>{region.name}</h3>
                <div className="flex items-center gap-3 mt-6">
                  <Phone className="w-4 h-4 text-[var(--color-nauber-primary)]" />
                  <span className="font-bold text-lg" style={{ color: "var(--foreground)" }}>{region.phone}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
