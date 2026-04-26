import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Mail, Phone, MessageSquare, MapPin } from 'lucide-react';

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'courses@aionline.com',
      href: 'mailto:courses@aionline.com',
      color: 'bg-orange-50 text-orange-600'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      color: 'bg-orange-50 text-orange-600'
    }
  ];

  return (
    <section id="contact" className="py-12 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about our courses? We're here to help you start your learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Cards */}
          {contactInfo.map((contact, idx) => {
            const Icon = contact.icon;
            return (
              <Card key={idx} className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${contact.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg">{contact.label}</CardTitle>
                  <CardDescription>Reach out to us anytime</CardDescription>
                </CardHeader>
                <CardContent>
                  <a 
                    href={contact.href}
                    className="text-2xl font-semibold text-gray-900 hover:text-orange-600 transition-colors break-all"
                  >
                    {contact.value}
                  </a>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Info Card */}
        <Card className="mt-12 max-w-4xl mx-auto bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-orange-600 p-2 rounded-lg">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Quick Response Guaranteed
                  </h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Our admissions team typically responds within 24 hours. Get personalized course recommendations and answers to all your questions.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Office Hours</div>
                    <div className="text-gray-700">Monday - Friday: 9 AM - 6 PM EST</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <div className="font-semibold text-gray-900">Response Time</div>
                    <div className="text-gray-700">Within 24 hours on business days</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}