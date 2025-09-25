export function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Nossa essência principal
            </h2>

            <div className="space-y-6 text-muted-foreground">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm mt-1">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Reinventar uniformes</h3>
                  <p>
                    Transformamos o comum em marcante, criando peças que unem elegância, identidade e funcionalidade em
                    cada detalhe.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm mt-1">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Design sofisticado</h3>
                  <p>
                    Cada uniforme é pensado com atenção aos detalhes, utilizando processos artesanais que garantem
                    qualidade e exclusividade.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-muted rounded-lg overflow-hidden">
              <img
                src="/fashion-design-atelier-workspace-elegant.jpg"
                alt="Atelier Fardelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-24 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-balance">
              Costurar identidade com estilo
            </h3>
            <p className="text-lg text-muted-foreground text-pretty">
              A Fardelier nasceu da fusão entre <strong className="text-foreground">farda</strong> e{" "}
              <strong className="text-foreground">atelier</strong>, traduzindo nossa essência: mais que vestir, é
              representar, transformar e costurar identidade com estilo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
