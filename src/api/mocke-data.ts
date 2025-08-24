export   const products = [
    {
      id: 1,
      name: "Fresh Bananas",
      category: "Fresh Produce",
      price: 3.50,
      originalPrice: 4.00,
      unit: "per kg",
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300&h=300&fit=crop",
      inStock: true,
      description: "Sweet, ripe bananas perfect for snacking or baking",
      discount: 12,
      popular: true
    },
    {
      id: 2,
      name: "Organic Tomatoes",
      category: "Fresh Produce",
      price: 5.25,
      unit: "per kg",
      image: "https://images.unsplash.com/photo-1546470427-e5380a73d1a7?w=300&h=300&fit=crop",
      inStock: true,
      description: "Fresh organic tomatoes, locally grown",
      popular: false
    },
    {
      id: 3,
      name: "Fresh Milk",
      category: "Dairy & Eggs",
      price: 2.75,
      unit: "1 liter",
      image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&h=300&fit=crop",
      inStock: true,
      description: "Pure fresh milk from local farms",
      popular: true
    },
    {
      id: 4,
      name: "Free Range Eggs",
      category: "Dairy & Eggs",
      price: 4.50,
      unit: "12 pieces",
      image: "https://images.unsplash.com/photo-1518569656558-1f25e69d93d7?w=300&h=300&fit=crop",
      inStock: true,
      description: "Farm-fresh free-range chicken eggs",
      popular: false
    },
    {
      id: 5,
      name: "Whole Chicken",
      category: "Meat & Seafood",
      price: 12.50,
      unit: "per kg",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=300&fit=crop",
      inStock: true,
      description: "Fresh whole chicken, locally sourced",
      popular: true
    },
    {
      id: 6,
      name: "Fresh Bread",
      category: "Bakery",
      price: 1.50,
      unit: "1 loaf",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300&h=300&fit=crop",
      inStock: true,
      description: "Freshly baked daily bread",
      popular: false
    },
    {
      id: 7,
      name: "Coca Cola",
      category: "Beverages",
      price: 1.25,
      originalPrice: 1.50,
      unit: "500ml",
      image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300&h=300&fit=crop",
      inStock: true,
      description: "Classic Coca Cola soft drink",
      discount: 17,
      popular: true
    },
    {
      id: 8,
      name: "Potato Chips",
      category: "Snacks",
      price: 2.25,
      unit: "150g pack",
      image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop",
      inStock: false,
      description: "Crispy potato chips, salted flavor",
      popular: false
    }
  ];

  
  // Dummy store data
export  const store = {
    id: 1,
    name: "Fresh Market",
    rating: 4.8,
    reviewCount: 1247,
    deliveryTime: "15-30 min",
    deliveryFee: 2.5,
    minOrder: 15.0,
    distance: "0.8 km",
    phone: "+250 788 123 456",
    address: "KG 15 Ave, Kigali",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=400&fit=crop",
    description:
      "Your neighborhood grocery store with fresh produce, pantry essentials, and daily necessities delivered fast.",
    isOpen: true,
    openHours: "6:00 AM - 10:00 PM",
  };

  // Product categories
export  const categories = [
    "All",
    "Fresh Produce",
    "Dairy & Eggs",
    "Meat & Seafood",
    "Bakery",
    "Beverages",
    "Snacks",
    "Household",
    "Health & Beauty",
  ];
