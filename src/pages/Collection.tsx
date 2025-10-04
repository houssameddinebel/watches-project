import { Button } from "@/components/ui/button";
import { useState } from "react";
import WatchCard from "@/components/WatchCard";
import Footer from "@/components/Footer";
import watch1 from "@/assets/watch-1.jpg";
import watch2 from "@/assets/watch-2.jpg";
import watch3 from "@/assets/watch-3.jpg";
import watch4 from "@/assets/watch-4.jpg";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const allWatches = [
  {
    id: 1,
    image: watch1,
    name: "Platinum Chronograph",
    collection: "Master Collection",
    price: "$45,000",
    category: "chronograph",
  },
  {
    id: 2,
    image: watch2,
    name: "Golden Heritage",
    collection: "Classic Series",
    price: "$38,500",
    category: "classic",
  },
  {
    id: 3,
    image: watch3,
    name: "Royal Blue Edition",
    collection: "Sport Elegance",
    price: "$52,000",
    category: "sport",
  },
  {
    id: 4,
    image: watch4,
    name: "Skeleton Masterpiece",
    collection: "Grand Complications",
    price: "$68,000",
    category: "complications",
  },
  {
    id: 5,
    image: watch1,
    name: "Diamond Prestige",
    collection: "Master Collection",
    price: "$95,000",
    category: "chronograph",
  },
  {
    id: 6,
    image: watch2,
    name: "Rose Gold Classic",
    collection: "Classic Series",
    price: "$42,000",
    category: "classic",
  },
  {
    id: 7,
    image: watch3,
    name: "Ocean Diver",
    collection: "Sport Elegance",
    price: "$48,000",
    category: "sport",
  },
  {
    id: 8,
    image: watch4,
    name: "Tourbillon Excellence",
    collection: "Grand Complications",
    price: "$125,000",
    category: "complications",
  },
];

const Collection = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Watches" },
    { id: "chronograph", label: "Chronograph" },
    { id: "classic", label: "Classic" },
    { id: "sport", label: "Sport" },
    { id: "complications", label: "Complications" },
  ];

  const filteredWatches =
    activeFilter === "all"
      ? allWatches
      : allWatches.filter((watch) => watch.category === activeFilter);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
          <h1 className="text-2xl font-display font-bold text-gradient">CHRONOS</h1>
          <div className="w-24"></div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 text-center bg-gradient-to-b from-secondary/30 to-background">
        <div className="container mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            Our <span className="text-gradient">Collection</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our complete range of luxury timepieces. Each watch represents
            the pinnacle of Swiss craftsmanship and timeless design.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {filters.map((filter) => (
              <Button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                variant={activeFilter === filter.id ? "default" : "outline"}
                className={
                  activeFilter === filter.id
                    ? "bg-primary text-primary-foreground"
                    : "border-border hover:border-primary"
                }
              >
                {filter.label}
              </Button>
            ))}
          </div>

          {/* Watch Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredWatches.map((watch, index) => (
              <div
                key={watch.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <WatchCard {...watch} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Collection;
