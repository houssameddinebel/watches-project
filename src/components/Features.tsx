import { Shield, Award, Gem, Clock } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every timepiece comes with official certification and lifetime authenticity guarantee.",
  },
  {
    icon: Award,
    title: "Swiss Excellence",
    description: "Handcrafted by master watchmakers with centuries of horological expertise.",
  },
  {
    icon: Gem,
    title: "Premium Materials",
    description: "Only the finest precious metals, gemstones, and materials used in each creation.",
  },
  {
    icon: Clock,
    title: "Lifetime Service",
    description: "Complimentary maintenance and lifetime support for your investment.",
  },
];

const Features = () => {
  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-full bg-primary/10">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
