import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface WatchCardProps {
  image: string;
  name: string;
  collection: string;
  price: string;
}

const WatchCard = ({ image, name, collection, price }: WatchCardProps) => {
  return (
    <Card className="group overflow-hidden bg-card border-border hover-lift">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-4 left-0 right-0 px-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <Button 
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              size="lg"
            >
              View Details
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-sm text-primary font-semibold tracking-wider uppercase mb-2">
          {collection}
        </p>
        <h3 className="text-xl font-display font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        <p className="text-2xl font-bold text-foreground">
          {price}
        </p>
      </div>
    </Card>
  );
};

export default WatchCard;
