import { useState } from 'react'

export default function IAReparadores() {
  const [pergunta, setPergunta] = useState('')
  const [resposta, setResposta] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pergunta.trim()) return

    setLoading(true)
    // Simulação de resposta da IA (em produção viria de uma API)
    setTimeout(() => {
      setResposta(`Com base na sua pergunta sobre "${pergunta}", posso orientá-lo sobre diagnóstico e reparo de veículos híbridos e elétricos. Para uma resposta mais precisa, recomendo verificar o sistema de baterias, o inversor e os componentes de alta tensão. Sempre lembre-se de seguir os protocolos de segurança NR10 ao trabalhar com sistemas de alta tensão.`)
      setLoading(false)
    }, 1500)
  }

  const perguntasFrequentes = [
    'Como diagnosticar problemas em baterias de VHE?',
    'Quais são os protocolos de segurança para trabalhar com alta tensão?',
    'Como fazer manutenção preventiva em veículos elétricos?',
    'Quais ferramentas são necessárias para reparar VHE?',
    'Como identificar problemas no sistema de recarga?'
  ]

  return (
    <section className="py-20 px-4 relative overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-blue-900/30 to-black/40"></div>
      
      <div className="container max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl mb-6 shadow-[0_0_20px_rgba(0,212,255,0.5)]">
            <span className="text-3xl">🤖</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            IA para Reparadores
          </h1>
          <p className="text-lg text-white/80 max-w-3xl mx-auto mb-8">
            Inteligência Artificial especializada em veículos híbridos e elétricos. 
            Faça perguntas e receba orientações técnicas precisas para qualquer situação automotiva.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="pergunta" className="block text-white font-semibold mb-2">
                Faça sua pergunta:
              </label>
              <textarea
                id="pergunta"
                value={pergunta}
                onChange={(e) => setPergunta(e.target.value)}
                placeholder="Ex: Como diagnosticar problemas em baterias de veículos elétricos?"
                className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px] resize-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading || !pergunta.trim()}
              className="w-full btn btn-primary py-3 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processando...' : 'Enviar Pergunta'}
            </button>
          </form>
        </div>

        {resposta && (
          <div className="bg-black/40 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <span>💡</span> Resposta da IA
            </h2>
            <p className="text-white/90 leading-relaxed">{resposta}</p>
          </div>
        )}

        <div className="bg-black/40 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Perguntas Frequentes</h2>
          <div className="space-y-3">
            {perguntasFrequentes.map((perguntaFreq, index) => (
              <button
                key={index}
                onClick={() => setPergunta(perguntaFreq)}
                className="w-full text-left bg-black/30 hover:bg-black/50 hover:border-cyan-400/40 border border-white/20 rounded-lg p-4 transition-all duration-300"
              >
                <p className="text-white/90">{perguntaFreq}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-black/40 backdrop-blur-md border border-cyan-500/30 rounded-3xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">Capacidades da IA</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-black/30 rounded-xl p-6 border border-cyan-500/20">
              <div className="text-3xl mb-3">🔍</div>
              <h3 className="text-white font-semibold mb-2">Diagnóstico Técnico</h3>
              <p className="text-white/80 text-sm">
                Orientações precisas para identificar problemas em sistemas VHE
              </p>
            </div>
            <div className="bg-black/30 rounded-xl p-6 border border-cyan-500/20">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-white font-semibold mb-2">Segurança</h3>
              <p className="text-white/80 text-sm">
                Protocolos de segurança e boas práticas para trabalhar com alta tensão
              </p>
            </div>
            <div className="bg-black/30 rounded-xl p-6 border border-cyan-500/20">
              <div className="text-3xl mb-3">🔧</div>
              <h3 className="text-white font-semibold mb-2">Procedimentos de Reparo</h3>
              <p className="text-white/80 text-sm">
                Passo a passo para reparos e manutenções em VHE
              </p>
            </div>
            <div className="bg-black/30 rounded-xl p-6 border border-cyan-500/20">
              <div className="text-3xl mb-3">📚</div>
              <h3 className="text-white font-semibold mb-2">Conhecimento Especializado</h3>
              <p className="text-white/80 text-sm">
                Base de conhecimento atualizada sobre tecnologias VHE
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600/30 to-cyan-500/30 rounded-3xl p-12 border border-cyan-500/30 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Adquira a IA Completa
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            Tenha acesso completo à IA especializada com recursos avançados e suporte prioritário
          </p>
          <a
            href="https://pay.hotmart.com/J102752532D"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary px-8 py-4 text-lg font-semibold hover:opacity-90 transition-opacity inline-block"
          >
            Comprar Agora
          </a>
        </div>
      </div>
    </section>
  )
}

