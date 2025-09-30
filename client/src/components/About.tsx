import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, Users, Building, TrendingUp, CheckCircle } from 'lucide-react';
import officeImage from '@assets/stock_images/professional_real_es_cd72bae0.jpg';

export default function About() {
  const achievements = [
    { icon: Building, number: '500+', label: 'Properties Sold' },
    { icon: Users, number: '1,200+', label: 'Happy Clients' },
    { icon: Award, number: '15+', label: 'Years Experience' },
    { icon: TrendingUp, number: '$2B+', label: 'Sales Volume' }
  ];

  const values = [
    {
      title: 'Integrity',
      description: 'We maintain the highest ethical standards in all our dealings'
    },
    {
      title: 'Excellence',
      description: 'We strive for perfection in every aspect of our service'
    },
    {
      title: 'Innovation',
      description: 'We leverage cutting-edge technology to enhance your experience'
    },
    {
      title: 'Results',
      description: 'We are committed to achieving your real estate goals'
    }
  ];

  return (
    <section id="about" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="mb-8">
              <Badge className="mb-4 bg-chart-2 text-black border-0" data-testid="badge-about-section">
                About Anaya Group
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-about-title">
                Your Trusted Real Estate Partner Since 2008
              </h2>
              <p className="text-lg text-muted-foreground mb-6" data-testid="text-about-description">
                Anaya Group has been at the forefront of real estate for over 15 years. 
                We combine deep market knowledge with personalized service to help our clients 
                find their perfect property investment.
              </p>
              <p className="text-muted-foreground mb-8" data-testid="text-about-mission">
                Our mission is to make real estate transactions seamless, transparent, and 
                successful for every client. Whether you're buying your first home, upgrading 
                to a luxury property, or making strategic investments, we're here to guide you 
                every step of the way.
              </p>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center hover-elevate transition-all duration-300">
                  <CardContent className="p-6">
                    <achievement.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                    <div className="text-2xl font-bold text-foreground" data-testid={`text-achievement-${index}-number`}>
                      {achievement.number}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid={`text-achievement-${index}-label`}>
                      {achievement.label}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Values */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground mb-4" data-testid="text-values-title">
                Our Core Values
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {values.map((value, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground" data-testid={`text-value-${index}-title`}>
                        {value.title}
                      </h4>
                      <p className="text-sm text-muted-foreground" data-testid={`text-value-${index}-description`}>
                        {value.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-lg shadow-xl">
              <img 
                src={officeImage} 
                alt="Anaya Group professional office environment"
                className="w-full h-96 object-cover"
                data-testid="img-office"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
            
            {/* Floating Stats Card */}
            <Card className="absolute -bottom-6 -left-6 bg-background shadow-2xl">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary" data-testid="text-satisfaction-rate">98%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}