import { IProduct } from '../models/IProduct'

export const bikeProducts: IProduct[] = [
    {
      id: "b001",
      name: "Mountain Explorer X500",
      type: "mountain",
      brand: "TrekStar",
      price: 89999,
      oldPrice: 99999,
      rating: 4.8,
      reviews: 124,
      inStock: false,
      isNew: true,
      discount: 10,
      specifications: {
        frameSize: ["S", "M", "L", "XL"],
        frameMaterial: "Aluminum",
        suspension: "Front",
        wheelSize: 29,
        speeds: 24,
        weight: 13.5,
        brakeType: "Hydraulic Disc",
      },
      features: [
        "Lightweight frame",
        "Shimano gears",
        "Hydraulic brakes",
        "Front suspension"
      ],
      image: "https://hyperbicycles.com/cdn/shop/products/27-5in-hyper-explorer-dual-suspension-mtb_1.jpg?v=1616708975",
      description: "Perfect for mountain trails and rough terrain, the Mountain Explorer X500 offers superior control and comfort.",
      category: ["mountain", "bestseller", "premium"],
    },
    {
      id: "b002",
      name: "City Cruiser C300",
      type: "city",
      brand: "UrbanRide",
      price: 45999,
      oldPrice: null,
      rating: 4.5,
      reviews: 89,
      inStock: true,
      isNew: false,
      discount: null,
      specifications: {
        frameSize: ["M", "L"],
        frameMaterial: "Steel",
        suspension: "None",
        wheelSize: 28,
        speeds: 7,
        weight: 14.2,
        brakeType: "V-Brake",
      },
      features: [
        "Comfortable saddle",
        "Rear rack",
        "Front basket mount",
        "LED lights"
      ],
      image: "https://thehybridbike.com/wp-content/uploads/2019/07/sixthreezero-Ride-in-The-Park-Womens-Touring-City-Road-Bicycle-with-Rear-Rack.jpg",  
      description: "The perfect companion for city commuting, featuring comfortable riding position and practical accessories.",
      category: ["city", "commuter"],
    },
    {
      id: "b003",
      name: "Road Master R750",
      type: "road",
      brand: "SpeedTech",
      price: 159999,
      oldPrice: 179999,
      rating: 4.9,
      reviews: 67,
      inStock: true,
      isNew: true,
      discount: 11,
      specifications: {
        frameSize: ["S", "M", "L"],
        frameMaterial: "Carbon Fiber",
        suspension: "None",
        wheelSize: 28,
        speeds: 22,
        weight: 8.1,
        brakeType: "Disc",
      },
      features: [
        "Carbon frame",
        "Ultegra groupset",
        "Aero design",
        "Carbon wheels"
      ],
      image: "https://avatars.mds.yandex.net/i?id=c5ea0e05a18621fce3a713e5081bd8e3_l-12869986-images-thumbs&n=13",
      description: "Professional-grade road bike for serious cyclists. Lightweight carbon frame and premium components.",
      category: ["road", "premium", "professional"],
    }
  ];

  export const filters = {
    types: ["mountain", "road", "city", "hybrid", "electric"],
    frameSizes: ["XS", "S", "M", "L", "XL"],
    priceRanges: [
      { id: 1, name: "До 50 000 ₽", min: 0, max: 50000 },
      { id: 2, name: "50 000 ₽ - 100 000 ₽", min: 50000, max: 100000 },
      { id: 3, name: "100 000 ₽ - 150 000 ₽", min: 100000, max: 150000 },
      { id: 4, name: "Более 150 000 ₽", min: 150000, max: Infinity }
    ],
    wheelSizes: [26, 27.5, 28, 29],
    brands: ["SpeedTech", "UrbanRide", "TrekStar"]
  };
  
  