import { useState } from 'react'

const faqs = [
  {
    q: 'Como funciona a capacitação em veículos híbridos e elétricos?',
    a: (
      <div>
        <p>Nossa metodologia exclusiva oferece:</p>
        <ol className="list-decimal ml-6">
          <li>Módulos de estudo online com estrutura completa</li>
          <li>8 mentorias ao vivo por ciclo com tutores especializados</li>
          <li>Imersão profissional gratuita ao final do curso</li>
          <li>Acompanhamento de Tutor Exclusivo para cada aluno</li>
          <li>Certificações reconhecidas no setor automotivo</li>
        </ol>
      </div>
    )
  },
  {
    q: 'Qual o retorno financeiro esperado após a capacitação?',
    a: (
      <div>
        <p>Com nossa metodologia comprovada, oferecemos:</p>
        <ul className="list-disc ml-6">
          <li><strong>Até 7 vezes mais retorno financeiro</strong> em relação ao modelo tradicional</li>
          <li>Oportunidades reais em um mercado em expansão</li>
          <li>Alto potencial de faturamento e empregabilidade</li>
          <li>Suporte para precificação e gestão de lucros</li>
        </ul>
      </div>
    )
  },
  {
    q: 'Preciso ter experiência prévia para fazer os cursos?',
    a: (
      <div>
        <p>Não! Nossos cursos são para todos os perfis:</p>
        <ul className="list-disc ml-6">
          <li><strong>Iniciantes:</strong> Desde quem nunca trocou uma roda</li>
          <li><strong>Profissionais:</strong> Quem já atua no ramo e quer se especializar</li>
          <li><strong>Aprendizado progressivo:</strong> Conteúdo prático e direcionado</li>
          <li><strong>Suporte completo:</strong> Tutor exclusivo para orientação integral</li>
        </ul>
      </div>
    )
  },
  {
    q: 'Como encontro pontos de recarga para meu veículo elétrico?',
    a: (
      <div>
        <p>Utilize nosso mapa nacional de pontos de recarga:</p>
        <ul className="list-disc ml-6">
          <li>Mapa atualizado em tempo real</li>
          <li>Informações de disponibilidade</li>
          <li>Tipos de carregadores disponíveis</li>
          <li>Localização em todo o Brasil</li>
        </ul>
      </div>
    )
  },
  {
    q: 'Como posso cadastrar minha oficina na plataforma?',
    a: (
      <div>
        <p>Cadastre sua oficina e ganhe visibilidade:</p>
        <ul className="list-disc ml-6">
          <li>Visibilidade nacional na plataforma</li>
          <li>Geolocalização em tempo real</li>
          <li>Conecte-se com clientes que precisam de serviços especializados</li>
          <li>Parcerias comerciais e divulgação estratégica</li>
        </ul>
      </div>
    )
  }
]

export default function ChatFAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Perguntas Frequentes</h2>
          <p className="text-white/80 text-lg">Tire suas dúvidas sobre veículos híbridos e elétricos</p>
        </div>

        <div className="mt-8 space-y-3 max-w-4xl mx-auto">
          {faqs.map((item, idx) => (
            <div key={idx} className="bg-black/40 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-6 cursor-pointer hover:bg-white/15 transition-all duration-300" onClick={() => setOpen(open === idx ? null : idx)}>
              <div className="font-semibold text-white text-lg">{item.q}</div>
              {open === idx && <div className="mt-3 text-white/90">{item.a}</div>}
            </div>
          ))}
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-6 mt-6 max-w-4xl mx-auto">
          <p className="text-white">Não encontrou sua dúvida? <a className="text-white/100 underline font-bold hover:text-white/80" href="/cursos"> Entre em contato conosco</a>!</p>
        </div>
      </div>
    </section>
  )
}
