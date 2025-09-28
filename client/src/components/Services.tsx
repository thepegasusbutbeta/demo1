import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Home, 
  TrendingUp, 
  Search, 
  Calculator, 
  FileText, 
  Users, 
  Shield, 
  Clock,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Home,
      title: 'Residential Sales',
      description: 'Expert guidance for buying and selling residential properties, from starter homes to luxury estates.',
      features: ['Market Analysis', 'Property Valuation', 'Negotiation Support', 'Closing Assistance'],
      popular: true
    },
    {
      icon: TrendingUp,
      title: 'Investment Properties',
      description: 'Strategic investment opportunities with comprehensive analysis and market insights.',
      features: ['ROI Analysis', 'Market Research', 'Portfolio Management', 'Rental Property Services'],
      popular: false
    },
    {
      icon: Search,
      title: 'Property Search',
      description: 'Personalized property search services tailored to your specific needs and preferences.',
      features: ['Custom Searches', 'Property Tours', 'Market Alerts', 'Comparative Analysis'],
      popular: false
    },
    {
      icon: Calculator,
      title: 'Property Valuation',
      description: 'Accurate property valuations using advanced market data and professional expertise.',
      features: ['CMA Reports', 'Market Trends', 'Pricing Strategy', 'Investment Analysis'],
      popular: false
    },
    {
      icon: FileText,
      title: 'Legal Support',
      description: 'Comprehensive legal support throughout your real estate transaction process.',
      features: ['Contract Review', 'Documentation', 'Compliance Check', 'Legal Guidance'],
      popular: false
    },
    {
      icon: Users,
      title: 'Client Consultation',
      description: 'One-on-one consultations to understand your goals and develop a strategic plan.',
      features: ['Needs Assessment', 'Strategic Planning', 'Goal Setting', 'Ongoing Support'],
      popular: true
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'We meet to discuss your needs, goals, and timeline'
    },
    {
      step: 2,
      title: 'Market Analysis',
      description: 'Comprehensive analysis of current market conditions'
    },
    {
      step: 3,
      title: 'Property Search/Listing',
      description: 'Find the perfect property or market your current one'
    },
    {
      step: 4,
      title: 'Negotiation',
      description: 'Expert negotiation to secure the best possible terms'
    },
    {
      step: 5,
      title: 'Closing',
      description: 'Smooth transaction completion with full support'
    }
  ];

  return (
    <section id="services" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-chart-2 text-black border-0" data-testid="badge-services-section">
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-services-title">
            Comprehensive Real Estate Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
            From first-time homebuyers to seasoned investors, we provide tailored services 
            to meet your unique real estate needs with professional expertise and dedication.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="group hover-elevate transition-all duration-300 relative">
              {service.popular && (
                <Badge className="absolute -top-3 left-6 bg-primary text-primary-foreground border-0" data-testid={`badge-popular-${index}`}>
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg" data-testid={`text-service-${index}-title`}>
                    {service.title}
                  </CardTitle>
                </div>
                <p className="text-muted-foreground" data-testid={`text-service-${index}-description`}>
                  {service.description}
                </p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                      <span data-testid={`text-service-${index}-feature-${featureIndex}`}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors hover-elevate"
                  onClick={() => console.log(`Inquiring about ${service.title}`)}
                  data-testid={`button-service-${index}-inquiry`}
                >
                  Learn More
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Timeline */}
        <div className="bg-background rounded-lg p-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4" data-testid="text-process-title">
              Our Proven Process
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-process-subtitle">
              We follow a structured approach to ensure every transaction is smooth, 
              transparent, and successful from start to finish.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-8 left-0 w-full h-0.5 bg-border hidden lg:block" />
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {processSteps.map((step, index) => (
                <div key={index} className="relative text-center">
                  {/* Step Circle */}
                  <div className="relative z-10 w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-primary-foreground font-bold text-lg" data-testid={`text-step-${index}-number`}>
                      {step.step}
                    </span>
                  </div>
                  
                  {/* Step Content */}
                  <h4 className="font-semibold text-foreground mb-2" data-testid={`text-step-${index}-title`}>
                    {step.title}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`text-step-${index}-description`}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-primary/5 rounded-lg p-8 max-w-3xl mx-auto">
            <Shield className="h-12 w-12 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4" data-testid="text-cta-title">
              Ready to Get Started?
            </h3>
            <p className="text-muted-foreground mb-6" data-testid="text-cta-description">
              Contact us today for a free consultation and let us help you achieve your real estate goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="hover-elevate"
                onClick={() => console.log('Scheduling consultation')}
                data-testid="button-schedule-consultation"
              >
                <Clock className="h-4 w-4 mr-2" />
                Schedule Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="hover-elevate"
                onClick={() => console.log('Calling office')}
                data-testid="button-call-now"
              >
                Call (555) 123-4567
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}