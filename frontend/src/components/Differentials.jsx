import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  MapPin, 
  Award, 
  HeadphonesIcon, 
  User, 
  Clock, 
  Shield,
  Star,
  Phone,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

const Differentials = () => {
  const mainFeatures = [
    {
      icon: MapPin,
      title: "Buscamos no hotel",
      description: "Transporte incluso direto do seu hotel"
    },
    {
      icon: Award,
      title: "Guias credenciados",
      description: "Profissionais certificados e experientes"
    },
    {
      icon: HeadphonesIcon,
      title: "Suporte completo",
      description: "Assistência durante toda a viagem"
    }
  ];

  const additionalFeatures = [
    {
      icon: User,
      title: "Experiência Personalizada",
      description: "Adaptamos cada passeio ao seu perfil e preferências"
    },
    {
      icon: Clock,
      title: "Horários Flexíveis",
      description: "Respeitamos seu tempo e oferecemos horários convenientes"
    },
    {
      icon: Shield,
      title: "Segurança Garantida",
      description: "Veículos seguros e roteiros testados para sua tranquilidade"
    }
  ];

  const stats = [
    { label: "Anos de Experiência", value: "5+", icon: TrendingUp },
    { label: "Clientes Satisfeitos", value: "1000+", icon: User },
    { label: "Satisfação", value: "100%", icon: Star },
    { label: "Suporte", value: "24/7", icon: Phone },
    { label: "Avaliação", value: "5★", icon: Star },
    { label: "Problemas", value: "0", icon: CheckCircle }
  ];

  return (
    <section id="diferenciais" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="bg-cyan-50 border-cyan-200 text-cyan-700 mb-4">
            Nossos Diferenciais
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
            Por que escolher a <span className="text-cyan-600">Vem com Vitor</span>?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Mais do que passeios, oferecemos experiências completas com todo o suporte 
            que você precisa para aproveitar Maceió sem preocupações.
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {mainFeatures.map((feature, index) => (
            <Card key={index} className="text-center p-8 hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-cyan-50 to-blue-50">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-cyan-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {additionalFeatures.map((feature, index) => (
            <div key={index} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <feature.icon className="h-6 w-6 text-cyan-600" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 lg:p-12 text-white mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
              Confie na nossa experiência
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Anos de experiência nos permitiram criar roteiros únicos e oferecer o melhor 
              de Maceió com total segurança e conforto.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-cyan-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;