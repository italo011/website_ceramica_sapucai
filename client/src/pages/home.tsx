import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { useCreateContactMessage } from "@/hooks/use-contact";
import { api, type ContactInput } from "@shared/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, Factory, ShieldCheck, Truck } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5535999578635?text=Vim%20pelo%20site%20e%20tenho%20interesse%20em%20conhecer%20mais%20produtos.";

const PRODUCT_IMAGES = [
  "https://idoxeyh.sufydely.com/produto_10.JPG",
  "https://idoxeyh.sufydely.com/produto_09.JPG",
  "https://idoxeyh.sufydely.com/produto_08.jpg",
  "https://idoxeyh.sufydely.com/produto_07.jpg",
  "https://idoxeyh.sufydely.com/produto_06.JPG",
  "https://idoxeyh.sufydely.com/produto_05.JPG",
  "https://idoxeyh.sufydely.com/produto_04.JPG",
  "https://idoxeyh.sufydely.com/produto_03.JPG",
  "https://idoxeyh.sufydely.com/produto_02.JPG",
  "https://idoxeyh.sufydely.com/produto_01.JPG",
];

const ILLUSTRATION_IMAGES = [
  "https://idoxeyh.sufydely.com/ilustracao_04.png",
  "https://idoxeyh.sufydely.com/ilustracao_03.jpg",
  "https://idoxeyh.sufydely.com/ilustracao_02.jpg",
  "https://idoxeyh.sufydely.com/ilustracao_01.JPG",
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Home() {
  const { mutate: sendMessage, isPending } = useCreateContactMessage();

  const form = useForm<ContactInput>({
    resolver: zodResolver(api.contact.create.input),
    defaultValues: { name: "", phone: "", message: "" }
  });

  const onSubmit = (data: ContactInput) => {
    sendMessage(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <WhatsAppButton />

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center min-h-[85vh]">
        {/* Decorative background shape */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

        {/* Background Image with Overlay */}
        {/* landing page hero brick texture background */}
        <div 
          className="absolute inset-0 z-0 opacity-15"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2000')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            mixBlendMode: 'multiply'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div initial="hidden" animate="visible" variants={fadeIn}>
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-wider mb-6">
                TRADIÇÃO E QUALIDADE
              </span>
              <h2 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-[1.1]">
                Construindo a base de grandes obras com a <span className="text-primary">força do barro.</span>
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl font-medium leading-relaxed">
                Fundada em 1993, a Cerâmica Vale do Sapucaí entrega excelência em blocos estruturais e de vedação para Santa Rita do Sapucaí e região.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/30 text-lg font-bold">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Solicitar Orçamento
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 px-8 border-2 border-border hover:bg-secondary rounded-xl text-lg font-bold">
                  <a href="#produtos">Ver Produtos</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="produtos" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Nossos <span className="text-primary">Produtos</span></h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Soluções cerâmicas de alta resistência para fundação, vedação e estruturação da sua obra.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {PRODUCT_IMAGES.map((url, i) => {
              const filename = url.split('/').pop()?.split('.')[0] || "";
              let displayName = "Bloco Cerâmico";

              if (filename.includes("03") || filename.includes("06")) {
                displayName = "Canaleta";
              } else if (filename.includes("01") || filename.includes("10")) {
                displayName = "Bloco Estrutural";
              } else if (
                filename.includes("02") || filename.includes("04") || filename.includes("05") ||
                filename.includes("07") || filename.includes("08") || filename.includes("09")
              ) {
                displayName = "Bloco de Vedação";
              }

              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group rounded-2xl overflow-hidden bg-background border border-border shadow-md hover-elevate flex flex-col"
                >
                  <div className="aspect-square w-full overflow-hidden bg-white p-4">
                    <img 
                      src={url} 
                      alt={displayName} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-end border-t border-border/50 bg-secondary/30">
                    <h3 className="font-bold text-foreground mb-3 text-center">{displayName}</h3>
                    <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                      <a 
                        href={`https://wa.me/5535999578635?text=${encodeURIComponent(`Tenho interesse neste produto: ${displayName} (${url})`)}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                      >
                        Cotar Preço
                      </a>
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ILLUSTRATIONS SECTION */}
      <section className="py-24 bg-secondary/50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Aplicações na <span className="text-primary">Prática</span></h2>
              <p className="text-muted-foreground">Veja a qualidade dos nossos blocos assentados em obras reais.</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ILLUSTRATION_IMAGES.map((url, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden shadow-lg h-64 sm:h-80 md:h-[400px] relative group"
              >
                <img 
                  src={url} 
                  alt={`Aplicação em obra ${i + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HISTORY & QUALITY SECTION */}
      <section id="historia" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <div className="flex items-center gap-4 mb-6 text-primary">
                <Factory className="w-8 h-8" />
                <h3 className="text-xl font-bold uppercase tracking-wider">Nossa História</h3>
              </div>
              <h2 className="text-4xl font-bold text-foreground mb-6 leading-tight">
                Mais de três décadas de dedicação à construção civil.
              </h2>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed text-balance">
                <p>
                  A <strong>Cerâmica Vale do Sapucaí</strong> foi fundada em 1993, na cidade de Santa Rita do Sapucaí, Minas Gerais. Desde o início, nossa missão sempre foi fornecer materiais cerâmicos de alta qualidade para a construção civil.
                </p>
                <p>
                  Ao longo dos anos, modernizamos nossos processos produtivos, investindo em tecnologia e capacitação de nossa equipe, sem perder a essência do trabalho cuidadoso com o barro.
                </p>
                <p>
                  Hoje, temos orgulho de ser uma referência na região, participando ativamente do desenvolvimento e do crescimento de centenas de obras, desde pequenas reformas até grandes empreendimentos imobiliários.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="bg-secondary p-6 rounded-xl border-l-4 border-primary">
                  <span className="text-4xl font-bold text-foreground block mb-1">30+</span>
                  <span className="text-sm font-semibold text-muted-foreground uppercase">Anos de Mercado</span>
                </div>
                <div className="bg-secondary p-6 rounded-xl border-l-4 border-primary">
                  <span className="text-4xl font-bold text-foreground block mb-1">100%</span>
                  <span className="text-sm font-semibold text-muted-foreground uppercase">Satisfação</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }} 
              whileInView={{ opacity: 1, x: 0 }} 
              viewport={{ once: true }}
              className="bg-foreground text-background p-10 md:p-12 rounded-3xl shadow-2xl relative"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-full blur-2xl opacity-50"></div>

              <div className="flex items-center gap-4 mb-8 text-primary">
                <ShieldCheck className="w-10 h-10" />
                <h3 className="text-2xl font-bold uppercase tracking-wider">Compromisso com a Qualidade</h3>
              </div>

              <div className="space-y-6">
                <p className="text-lg leading-relaxed text-background/90 text-balance">
                  A qualidade é o pilar fundamental da nossa operação. Utilizamos argila rigorosamente selecionada e processos de queima controlados para garantir que cada tijolo ou bloco cerâmico atenda às normas técnicas vigentes.
                </p>
                <ul className="space-y-4 mt-6">
                  {[
                    "Alta resistência mecânica para segurança estrutural.",
                    "Excelente isolamento térmico e acústico.",
                    "Padronização de medidas facilitando o assentamento.",
                    "Sustentabilidade: uso responsável dos recursos naturais."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                      <span className="text-background/80 font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* FAQ & CONTACT SECTION */}
      <section id="contato" className="py-24 bg-secondary/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* FAQ */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">Perguntas <span className="text-primary">Frequentes</span></h2>

              <Accordion type="single" collapsible className="w-full bg-white rounded-2xl shadow-sm border border-border p-2">
                <AccordionItem value="item-1" className="border-b border-border/50 px-4">
                  <AccordionTrigger className="text-left font-bold text-lg py-5 hover:text-primary transition-colors">
                    Fazem entregas na região?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-5">
                    Sim! Possuímos frota própria e realizamos entregas em Santa Rita do Sapucaí e em várias cidades do Sul de Minas. Consulte-nos via WhatsApp para verificar as condições e o frete para o seu endereço.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="border-b border-border/50 px-4">
                  <AccordionTrigger className="text-left font-bold text-lg py-5 hover:text-primary transition-colors">
                    Quais são as formas de pagamento?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-5">
                    Buscamos facilitar sua obra. Aceitamos PIX, cartões de crédito e débito, além de oferecer condições especiais de faturamento para construtoras e grandes volumes, mediante aprovação de cadastro.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-3" className="border-b border-border/50 px-4">
                  <AccordionTrigger className="text-left font-bold text-lg py-5 hover:text-primary transition-colors">
                    Os blocos seguem normas técnicas?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-5">
                    Com certeza. Todos os nossos produtos cerâmicos são produzidos seguindo rigorosos padrões de qualidade, garantindo a resistência mecânica, dimensões padronizadas e a durabilidade que sua obra exige.
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="px-4 border-none">
                  <AccordionTrigger className="text-left font-bold text-lg py-5 hover:text-primary transition-colors">
                    Qual a quantidade mínima para pedido?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base pb-5">
                    Atendemos desde pequenas reformas até o fornecimento contínuo para grandes construtoras. A quantidade mínima para entrega pode variar conforme a distância. Entre em contato para encontrarmos a melhor solução para sua necessidade.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <div className="mt-8 flex items-center gap-4 p-6 bg-primary/10 rounded-2xl border border-primary/20">
                <Truck className="w-10 h-10 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold text-foreground">Logística Eficiente</h4>
                  <p className="text-sm text-muted-foreground">Entregamos diretamente no canteiro da sua obra com segurança e pontualidade.</p>
                </div>
              </div>
            </motion.div>

            {/* Support Message Info */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-border flex flex-col items-center justify-center text-center"
            >
              <h2 className="text-3xl font-bold text-foreground mb-4">Atendimento <span className="text-primary">Especializado</span></h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Nossa equipe técnica acompanha seu projeto desde a escolha do tijolo até a entrega final.
              </p>

              <Button asChild size="lg" className="h-16 px-10 bg-[#25D366] hover:bg-[#25D366]/90 text-white rounded-xl shadow-lg shadow-[#25D366]/30 text-xl font-bold">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  Chamar no WhatsApp
                </a>
              </Button>
            </motion.div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}