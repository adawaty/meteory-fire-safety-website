"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Shield, Award } from "lucide-react";
import { Link } from "wouter";
import ProductGallery from "./ProductGallery";

interface ProductCardProps {
  name: string;
  description: string;
  image: string;
  category: string;
  features?: string[];
  price?: string;
  badge?: string;
  className?: string;
  variant?: "default" | "featured" | "compact";
}

export default function ProductCard({
  name,
  description,
  image,
  category,
  features = [],
  price,
  badge,
  className = "",
  variant = "default"
}: ProductCardProps) {
  const cardVariants = {
    default: {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6 }
    },
    featured: {
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, delay: 0.2 }
    },
    compact: {
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.4 }
    }
  };

  const getCardSize = () => {
    switch (variant) {
      case "featured":
        return "max-w-md";
      case "compact":
        return "max-w-sm";
      default:
        return "max-w-sm";
    }
  };

  return (
    <motion.div
      variants={cardVariants[variant]}
      initial="initial"
      animate="animate"
      whileHover={{ scale: 1.02, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
      className={`${getCardSize()} ${className}`}
    >
      <Card className="group card-enhanced overflow-hidden h-full flex flex-col">
        {/* Badge Section */}
        {badge && (
          <div className="absolute top-4 left-4 z-10">
            <Badge className="bg-primary text-white px-3 py-1 text-sm font-bold">
              {badge}
            </Badge>
          </div>
        )}

        {/* Image Section */}
        <div className="relative overflow-hidden">
          <div className="aspect-square bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-8">
            <ProductGallery
              images={[image]}
              alt={name}
              showThumbnails={false}
              className="w-full h-full"
            />
          </div>
          
          {/* Overlay on Hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            <div className="absolute bottom-4 left-4 right-4">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <p className="text-white text-sm mb-2">Quick View</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Content Section */}
        <CardContent className="p-6 flex-1 flex flex-col">
          <div className="flex-1">
            {/* Category Badge */}
            <Badge variant="outline" className="mb-3 text-xs">
              {category}
            </Badge>

            {/* Product Name */}
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-200">
              {name}
            </h3>

            {/* Description */}
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
              {description}
            </p>

            {/* Features */}
            {features.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-primary">Key Features</span>
                </div>
                <ul className="space-y-1">
                  {features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Price */}
            {price && (
              <div className="mb-4">
                <span className="text-2xl font-bold text-primary">{price}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button asChild className="w-full btn-premium" size="sm">
                <Link href="/contact">
                  Get Quote
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button variant="outline" className="w-full btn-premium" size="sm">
                <Award className="mr-2 w-4 h-4" />
                View Specs
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}