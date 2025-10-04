import WatchCard from "./WatchCard";
import watch1 from "@/assets/watch-1.jpg";
import watch2 from "@/assets/watch-2.jpg";
import watch3 from "@/assets/watch-3.jpg";
import watch4 from "@/assets/watch-4.jpg";

const watches = [
  {
    id: 1,
    image: watch1,
    name: "Platinum Chronograph",
    collection: "Master Collection",
    price: "$45,000",
  },
  {
    id: 2,
    image: watch2,
    name: "Golden Heritage",
    collection: "Classic Series",
    price: "$38,500",
  },
  {
    id: 3,
    image: watch3,
    name: "Royal Blue Edition",
    collection: "Sport Elegance",
    price: "$52,000",
  },
  {
    id: 4,
    image: watch4,
    name: "Skeleton Masterpiece",
    collection: "Grand Complications",
    price: "$68,000",
  },
];

const FeaturedCollection = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Featured <span className="text-gradient">Collection</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked masterpieces that define luxury and precision. 
            Each timepiece tells a story of unparalleled craftsmanship.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {watches.map((watch, index) => (
            <div 
              key={watch.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <WatchCard {...watch} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;
