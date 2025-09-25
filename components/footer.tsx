export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-foreground rounded-sm"></div>
              <span className="text-xl font-bold tracking-tight">FARDELIER</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 max-w-md text-pretty">
              Reinventamos uniformes unindo elegância, identidade e função. Mais que vestir: é representar, transformar
              e costurar identidade com estilo.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>Uniformes Corporativos</li>
              <li>Uniformes para Eventos</li>
              <li>Consultoria de Estilo</li>
              <li>Design Personalizado</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>contato@fardelier.com.br</li>
              <li>(71) 98765-4321</li>
              <li>Rua das Artes, 21 - Salvador</li>
              <li>@fardelier</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p className="text-primary-foreground/60 text-sm mb-2">CNPJ: 12.945.678/0001-90</p>
          <p className="text-primary-foreground/60 text-sm">© 2025 Fardelier. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
