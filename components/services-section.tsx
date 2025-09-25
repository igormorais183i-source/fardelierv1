import { Card, CardContent } from "@/components/ui/card"
import { Scissors, Users, Sparkles } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Scissors,
      title: "Uniformes Corporativos",
      description: "Criamos uniformes que refletem a identidade da sua empresa com elegância e profissionalismo.",
    },
    {
      icon: Users,
      title: "Uniformes para Eventos",
      description: "Peças exclusivas para eventos especiais que garantem uma apresentação impecável.",
    },
    {
      icon: Sparkles,
      title: "Consultoria de Estilo",
      description: "Desenvolvemos a identidade visual completa dos seus uniformes, do conceito à execução.",
    },
  ]

  return (
    <section id="servicos" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Aliar inovação, durabilidade e elegância
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Oferecemos soluções completas em uniformes personalizados, desde o conceito inicial até a entrega final.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <service.icon className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground text-pretty">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4 text-balance">
              Uma abordagem global para um modelo de excelência
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-6">
                <img src="/handshake-business-meeting-consultation.jpg" alt="Consultoria" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Consultoria</h4>
              <p className="text-muted-foreground text-sm">
                Entendemos suas necessidades e desenvolvemos o conceito ideal.
              </p>
            </div>

            <div className="text-center">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-6">
                <img src="/fashion-design-sketching-creative-process.jpg" alt="Criação" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Criação</h4>
              <p className="text-muted-foreground text-sm">Desenvolvemos designs únicos com atenção aos detalhes.</p>
            </div>

            <div className="text-center">
              <div className="aspect-square bg-muted rounded-lg overflow-hidden mb-6">
                <img src="/tailoring-craftsmanship-sewing-atelier.jpg" alt="Execução" className="w-full h-full object-cover" />
              </div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Execução</h4>
              <p className="text-muted-foreground text-sm">
                Produzimos com processos artesanais e controle de qualidade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
