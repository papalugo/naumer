import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone, MessageSquare } from "lucide-react";

export default function ContatoPage() {
  return (
    <div className="flex flex-col flex-1 w-full min-h-screen pt-32 pb-20 font-sans transition-colors duration-300" style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}>
      
      {/* Hero Floating Card */}
      <section className="container mx-auto px-4 md:px-6 mb-16">
        <div 
          className="rounded-2xl md:rounded-[40px] py-12 md:py-16 px-8 relative overflow-hidden shadow-2xl shadow-black/20 border transition-colors duration-300"
          style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        >
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[300px] bg-[var(--color-nauber-primary)] rounded-full opacity-10 blur-[100px]"></div>
          <div className="container mx-auto relative z-10 text-center">
            <div 
              className="backdrop-blur-sm border text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-full mb-8 w-fit mx-auto transition-colors duration-300"
              style={{ backgroundColor: "rgba(255,255,255,0.05)", borderColor: "var(--card-border)", color: "var(--muted)" }}
            >
              Fale com um Especialista
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-none mb-6" style={{ color: "var(--foreground)" }}>
              Sede Operacional <br/><span className="text-[var(--color-nauber-accent)]">& Suporte.</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Infos de Contato */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {[
              { 
                icon: MessageSquare, 
                title: "WhatsApp Direto", 
                desc: "Fale com um consultor técnico agora mesmo.", 
                value: "+55 (47) 99621-0018",
                hover: "group-hover:text-[#25d366]",
                iconBg: "group-hover:bg-[#25d366]"
              },
              { 
                icon: Phone, 
                title: "Central", 
                desc: "Seg a Sex, em horário comercial.", 
                value: "+55 (47) 3374-5969",
                hover: "group-hover:text-[var(--color-nauber-primary)]",
                iconBg: "group-hover:bg-[var(--color-nauber-primary)]"
              },
              { 
                icon: MapPin, 
                title: "Matriz", 
                desc: "Rua Mal. Castelo Branco, 2477 Centro, Schroeder - SC CEP: 89275-000", 
                value: "Ver no Mapa",
                hover: "group-hover:text-[var(--color-nauber-accent)]",
                iconBg: "group-hover:bg-[var(--color-nauber-accent)] group-hover:text-black"
              }
            ].map((info, i) => (
              <div 
                key={i} 
                className="rounded-xl md:rounded-[32px] p-8 md:p-10 shadow-xl border transition-all cursor-pointer group hover:-translate-y-1"
                style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
              >
                <div 
                  className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center mb-6 border transition-colors ${info.iconBg}`}
                  style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--muted)" }}
                >
                  <info.icon className="w-6 h-6 md:w-7 md:h-7" />
                </div>
                <h3 className="font-black text-xl md:text-2xl uppercase tracking-tighter mb-2" style={{ color: "var(--foreground)" }}>{info.title}</h3>
                <p className="font-medium text-base md:text-lg leading-relaxed mb-6" style={{ color: "var(--muted)" }}>{info.desc}</p>
                <p className={`text-lg md:text-xl font-bold transition-colors ${info.hover}`} style={{ color: "var(--foreground)" }}>{info.value}</p>
              </div>
            ))}
          </div>

          {/* Formulário */}
          <div 
            className="lg:col-span-8 rounded-2xl md:rounded-[40px] p-8 md:p-16 shadow-2xl border h-full transition-colors duration-300"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
          >
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4" style={{ color: "var(--foreground)" }}>Envie uma Mensagem</h2>
              <p className="font-medium text-lg" style={{ color: "var(--muted)" }}>Retornamos o contato em até um dia útil.</p>
            </div>
            
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest ml-4" style={{ color: "var(--muted)" }}>Nome Completo</label>
                  <input 
                    type="text" 
                    className="w-full h-14 md:h-16 border px-6 focus:outline-none focus:border-[var(--color-nauber-primary)] transition-colors rounded-full font-medium placeholder:opacity-50" 
                    style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
                    placeholder="Ex: João Silva" 
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest ml-4" style={{ color: "var(--muted)" }}>Telefone / WhatsApp</label>
                  <input 
                    type="tel" 
                    className="w-full h-14 md:h-16 border px-6 focus:outline-none focus:border-[var(--color-nauber-primary)] transition-colors rounded-full font-medium placeholder:opacity-50" 
                    style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
                    placeholder="(00) 00000-0000" 
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest ml-4" style={{ color: "var(--muted)" }}>E-mail Profissional</label>
                <input 
                  type="email" 
                  className="w-full h-14 md:h-16 border px-6 focus:outline-none focus:border-[var(--color-nauber-primary)] transition-colors rounded-full font-medium placeholder:opacity-50" 
                  style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
                  placeholder="seu@email.com" 
                />
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest ml-4" style={{ color: "var(--muted)" }}>Motivo do Contato</label>
                <select 
                  className="w-full h-14 md:h-16 border px-6 focus:outline-none focus:border-[var(--color-nauber-primary)] transition-colors rounded-full font-medium appearance-none"
                  style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
                >
                  <option>Dúvida sobre Produtos</option>
                  <option>Assistência Técnica</option>
                  <option>Ser um Revendedor</option>
                  <option>Outro Assunto</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest ml-4" style={{ color: "var(--muted)" }}>Sua Mensagem</label>
                <textarea 
                  rows={5} 
                  className="w-full border p-6 focus:outline-none focus:border-[var(--color-nauber-primary)] transition-colors rounded-2xl md:rounded-[32px] font-medium resize-none placeholder:opacity-50" 
                  style={{ backgroundColor: "var(--section-alt)", borderColor: "var(--card-border)", color: "var(--foreground)" }}
                  placeholder="Como podemos ajudar o seu negócio?"
                ></textarea>
              </div>

              <Button className="w-full h-16 text-lg uppercase tracking-widest font-black mt-8 rounded-full shadow-2xl shadow-[var(--color-nauber-primary)]/20">
                Enviar Solicitação Segura
              </Button>
            </form>
          </div>

        </div>
      </section>

    </div>
  );
}
