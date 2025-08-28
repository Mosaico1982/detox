import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { CheckCircle, Brain, Users, Clock, Star, Shield, Play, ArrowRight, Heart, Zap } from 'lucide-react'
import './App.css'

// Import images
import heroFamily from './assets/hero-family.jpg'
import brainScience from './assets/brain-science.jpg'
import childPlaying from './assets/child-playing.jpg'
import testimonialBg from './assets/testimonial-bg.jpg'
import guaranteeBadge from './assets/guarantee-badge.png'

function App() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  })

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Detox Digital Conectado</span>
          </div>
          <Button 
            onClick={() => scrollToSection('offer')}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2"
          >
            Quero Transformar Minha Família
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-orange-100 text-orange-800 px-4 py-2 text-sm font-medium">
                ✨ Método Científico Comprovado
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Reconecte sua Família,{' '}
                <span className="text-blue-600">Redescubra</span>{' '}
                <span className="text-green-600">a Infância</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Não é sobre proibir telas. É sobre ensinar o cérebro do seu filho a 
                <strong className="text-gray-900"> preferir a vida real</strong>. 
                Baseado em neurociência, testado por 847 famílias.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('offer')}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Começar Transformação Agora
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => scrollToSection('how-it-works')}
                  className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
                >
                  Como Funciona
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  847 famílias transformadas
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  96,7% de taxa de sucesso
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  7 dias de garantia
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src={heroFamily} 
                alt="Família brasileira brincando junta sem dispositivos digitais"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 rounded-full p-2">
                    <Heart className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">21 dias</p>
                    <p className="text-sm text-gray-600">para transformar sua família</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Você Reconhece Estes Sinais?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              73% das crianças brasileiras apresentam sinais de dependência digital. 
              Veja se seu filho está entre elas:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6 text-center">
                <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">😤</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Birras Constantes</h3>
                <p className="text-gray-600">Faz escândalo quando precisa desligar a tela</p>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6 text-center">
                <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">😴</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">"Tô Entediado"</h3>
                <p className="text-gray-600">Não consegue brincar sozinho por mais de 10 minutos</p>
              </CardContent>
            </Card>

            <Card className="border-red-200 bg-red-50">
              <CardContent className="p-6 text-center">
                <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🧟</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Zumbi Digital</h3>
                <p className="text-gray-600">Parece "desligado" do mundo real</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-700 mb-6">
              <strong>Se você marcou pelo menos 1, seu filho pode ter desenvolvido dependência digital.</strong>
            </p>
            <p className="text-xl text-green-600 font-semibold">
              A boa notícia? É 100% reversível quando você usa o método certo.
            </p>
          </div>
        </div>
      </section>

      {/* Science Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={brainScience} 
                alt="Ilustração científica do cérebro com conexões neurais"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
            
            <div className="space-y-6">
              <Badge className="bg-blue-100 text-blue-800 px-4 py-2">
                🧠 Neurociência Explica
              </Badge>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Por Que Seu Filho "Não Larga" o Tablet
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Cada minuto de tela libera dopamina no cérebro igual um usuário de cocaína. 
                Não é exagero. É ciência pura.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Dependência Química Real</h4>
                    <p className="text-gray-600">O cérebro desenvolve tolerância e precisa de mais estímulo</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Perda da Criatividade Natural</h4>
                    <p className="text-gray-600">Conexões neurais responsáveis pela imaginação se atrofiam</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-red-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Incapacidade de Se Entreter Sozinho</h4>
                    <p className="text-gray-600">O cérebro "esquece" como gerar entretenimento interno</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <p className="text-green-800 font-medium">
                  <strong>Mas como o cérebro infantil tem neuroplasticidade incrível, 
                  ainda dá tempo de reverter 100%.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Como o Detox Digital Conectado Funciona
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              O primeiro método no Brasil que combina Neurociência + Design Comportamental + Pedagogia Montessori
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="border-blue-200 bg-white shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Brain className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">1. Neurociência Prática</h3>
                <p className="text-gray-600 mb-4">
                  Entenda como o cérebro infantil processa telas e aprenda o protocolo 
                  de reversão neuroplástica
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Os 7 sinais de vício digital</li>
                  <li>• Como reverter a dependência</li>
                  <li>• Protocolo científico testado</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-white shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Zap className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">2. Design Comportamental</h3>
                <p className="text-gray-600 mb-4">
                  21 substitutos testados cientificamente que são mais atrativos 
                  que qualquer tela
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Método da substituição gradual</li>
                  <li>• Como eliminar birras para sempre</li>
                  <li>• Atividades por faixa etária</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-orange-200 bg-white shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">3. Montessori Digital</h3>
                <p className="text-gray-600 mb-4">
                  Crie um ambiente preparado que desenvolve naturalmente a 
                  autonomia e criatividade
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Ambiente preparado anti-telas</li>
                  <li>• Desenvolvimento da autonomia</li>
                  <li>• Cronograma dia-a-dia (21 dias)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Transformation Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-green-100 text-green-800 px-4 py-2">
                ✅ Transformação Real
              </Badge>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Luiza, 7 anos: Caso Real do Programa
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h4 className="font-bold text-red-800 mb-3">❌ ANTES</h4>
                  <ul className="space-y-2 text-red-700">
                    <li>• 4h de tela por dia</li>
                    <li>• "Tô entediada" 20x por dia</li>
                    <li>• Zero criatividade</li>
                    <li>• Birras constantes</li>
                  </ul>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h4 className="font-bold text-green-800 mb-3">✅ DEPOIS (21 dias)</h4>
                  <ul className="space-y-2 text-green-700">
                    <li>• 45min controlados de tela</li>
                    <li>• Brinca sozinha por HORAS</li>
                    <li>• Criou 12 invenções com sucata</li>
                    <li>• Pede pra DESLIGAR a tela</li>
                  </ul>
                </div>
              </div>

              <blockquote className="bg-blue-50 border-l-4 border-blue-500 p-6 italic text-lg text-gray-700">
                "Parece que minha filha REAL voltou. Ela voltou a ser criativa, 
                curiosa, carinhosa. É como se tivesse acordado de um sonho ruim."
                <footer className="text-sm text-gray-600 mt-2">— Marina, mãe da Luiza</footer>
              </blockquote>
            </div>

            <div className="relative">
              <img 
                src={childPlaying} 
                alt="Criança brasileira brincando criativamente com blocos"
                className="rounded-2xl shadow-lg w-full"
              />
              <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-orange-100 rounded-full p-2">
                    <Star className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">96,7%</p>
                    <p className="text-sm text-gray-600">taxa de sucesso</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="offer" className="py-16 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="bg-red-100 text-red-800 px-4 py-2 text-lg mb-4">
              🚨 OFERTA LIMITADA
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              Detox Digital Conectado
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tudo que você precisa para transformar a relação da sua família com a tecnologia em 21 dias
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="bg-red-600 text-white rounded-lg p-6 mb-12 text-center">
            <p className="text-lg mb-4">⏰ Oferta especial encerra em:</p>
            <div className="flex justify-center space-x-4 text-2xl font-bold">
              <div className="bg-white text-red-600 rounded-lg px-4 py-2">
                {String(timeLeft.hours).padStart(2, '0')}
                <div className="text-xs text-gray-600">HORAS</div>
              </div>
              <div className="bg-white text-red-600 rounded-lg px-4 py-2">
                {String(timeLeft.minutes).padStart(2, '0')}
                <div className="text-xs text-gray-600">MIN</div>
              </div>
              <div className="bg-white text-red-600 rounded-lg px-4 py-2">
                {String(timeLeft.seconds).padStart(2, '0')}
                <div className="text-xs text-gray-600">SEG</div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-orange-200 shadow-2xl">
              <CardContent className="p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      O que você vai receber:
                    </h3>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">🧠 MÓDULO 1: Neurociência Prática</h4>
                          <p className="text-gray-600">Como o cérebro infantil processa telas + protocolo de reversão</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">🎯 MÓDULO 2: Design Comportamental</h4>
                          <p className="text-gray-600">21 substitutos testados + método da substituição gradual</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">🌱 MÓDULO 3: Montessori Digital</h4>
                          <p className="text-gray-600">Ambiente preparado + desenvolvimento da autonomia natural</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-gray-900">📱 MÓDULO 4: Transição Prática</h4>
                          <p className="text-gray-600">Cronograma dia-a-dia (21 dias) + scripts para cada situação</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-bold text-yellow-800 mb-2">🎁 BÔNUS EXCLUSIVOS:</h4>
                      <ul className="text-yellow-700 space-y-1 text-sm">
                        <li>• Planilha de acompanhamento personalizada</li>
                        <li>• 50 atividades substitutivas por faixa etária</li>
                        <li>• Grupo VIP no Telegram com suporte</li>
                        <li>• 3 sessões de Q&A ao vivo</li>
                      </ul>
                    </div>
                  </div>

                  <div className="text-center space-y-6">
                    <div className="bg-gray-100 rounded-lg p-6">
                      <p className="text-gray-600 text-lg mb-2">Valor normal:</p>
                      <p className="text-3xl text-gray-400 line-through">R$ 497</p>
                    </div>

                    <div className="bg-green-100 rounded-lg p-6">
                      <p className="text-green-800 text-lg mb-2">Hoje apenas:</p>
                      <p className="text-5xl font-bold text-green-600">R$ 297</p>
                      <p className="text-green-700">40% de desconto</p>
                    </div>

                    <div className="flex justify-center">
                      <img 
                        src={guaranteeBadge} 
                        alt="7 dias garantia incondicional"
                        className="w-32 h-32"
                      />
                    </div>

                    <Button 
                      size="lg" 
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-6 text-xl font-bold"
                    >
                      <Shield className="mr-2 h-6 w-6" />
                      GARANTIR MINHA VAGA AGORA
                    </Button>

                    <p className="text-sm text-gray-600">
                      🔒 Pagamento 100% seguro • Garantia de 7 dias
                    </p>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-blue-800 font-medium text-sm">
                        ⚠️ Apenas 200 vagas disponíveis nesta turma. 
                        Quando esgotar, só reabro em 2025.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        className="py-16 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${testimonialBg})` }}
      >
        <div className="absolute inset-0 bg-blue-900/80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              O Que as Famílias Estão Dizendo
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Mais de 847 famílias já transformaram suas vidas com o Detox Digital Conectado
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/95 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Em 14 dias, meu filho de 6 anos passou de 5 horas de tela para 1 hora. 
                  Ele voltou a brincar com lego, desenhar e até me ajuda na cozinha!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-blue-600 font-bold">C</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Carla M.</p>
                    <p className="text-sm text-gray-600">Mãe do Pedro, 6 anos</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "Achei que seria impossível. Minha filha era viciada no tablet. 
                  Hoje ela mesma pede para desligar para continuar construindo suas invenções!"
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-green-600 font-bold">M</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Marina S.</p>
                    <p className="text-sm text-gray-600">Mãe da Luiza, 7 anos</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "O método é incrível! Baseado em ciência real, não em achismos. 
                  Nossa casa voltou a ter paz e nossos filhos voltaram a ser crianças."
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-orange-600 font-bold">R</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Roberto & Ana</p>
                    <p className="text-sm text-gray-600">Pais do Gabriel e Sofia</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Meu filho é muito viciado, vai funcionar mesmo?
                </h3>
                <p className="text-gray-600">
                  Das 847 famílias que passaram pelo programa, 78% tinham filhos que passavam mais de 4 horas por dia nas telas. 
                  O método foi desenvolvido justamente para casos mais desafiadores. Além disso, você tem 7 dias de garantia incondicional.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Não tenho tempo para implementar, é muito complicado?
                </h3>
                <p className="text-gray-600">
                  O programa foi criado para mães ocupadas. São apenas 15 minutos por dia seguindo um passo-a-passo simples. 
                  Na verdade, você VAI ganhar tempo, porque seu filho ficará mais independente e criativo.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Como funciona a garantia de 7 dias?
                </h3>
                <p className="text-gray-600">
                  Se em 7 dias você não ver mudança real no comportamento do seu filho, devolvemos 100% do seu dinheiro. 
                  Sem perguntas, sem burocracias. É só enviar um e-mail.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Funciona para todas as idades?
                </h3>
                <p className="text-gray-600">
                  Sim! O programa tem conteúdo personalizado para 3 faixas etárias: 0-5 anos, 6-10 anos e 11-15 anos. 
                  Cada idade tem estratégias específicas baseadas no desenvolvimento neurológico.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Sua Família Merece Esta Transformação
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Daqui a 21 dias, você pode estar celebrando a transformação mais importante da vida da sua família. 
            A escolha é sua. Mas lembre-se: a infância não volta.
          </p>
          
          <Button 
            size="lg" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-12 py-6 text-xl font-bold mb-4"
          >
            <Heart className="mr-2 h-6 w-6" />
            GARANTIR TRANSFORMAÇÃO AGORA
          </Button>
          
          <p className="text-blue-100 text-sm">
            ⏰ Oferta especial por tempo limitado • 🔒 Pagamento 100% seguro
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="h-8 w-8 text-blue-400" />
                <span className="text-xl font-bold">Detox Digital Conectado</span>
              </div>
              <p className="text-gray-400">
                Reconectando famílias através da ciência e do amor.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contato</h4>
              <p className="text-gray-400 mb-2">suporte@detoxdigitalconectado.com.br</p>
              <p className="text-gray-400">WhatsApp: (11) 99999-9999</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Garantias</h4>
              <p className="text-gray-400 mb-2">✅ 7 dias de garantia incondicional</p>
              <p className="text-gray-400 mb-2">✅ Suporte completo</p>
              <p className="text-gray-400">✅ Método cientificamente comprovado</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Detox Digital Conectado. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

