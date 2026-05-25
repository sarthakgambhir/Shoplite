// Use local images in public/products/ — external URLs (e.g. Picsum) change between runs.
export const products = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 79.99,
    image: "/products/1-headphones.jpg",
    description: "Over-ear Bluetooth headphones with noise cancellation.",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 199.99,
    image: "/products/2-watch.jpg",
    description: "Fitness tracking, heart rate monitor, and notifications.",
  },
  {
    id: "3",
    name: "Laptop Stand",
    price: 34.99,
    image: "/products/3-laptop-stand.jpg",
    description: "Aluminum adjustable stand for better ergonomics.",
  },
  {
    id: "4",
    name: "Mechanical Keyboard",
    price: 89.99,
    image: "/products/4-keyboard.jpg",
    description: "RGB backlit keyboard with tactile switches.",
  },
  {
    id: "5",
    name: "USB-C Hub",
    price: 49.99,
    image: "/products/5-usb-hub.jpg",
    description: "7-in-1 hub with HDMI, USB 3.0, and SD card reader.",
  },
  {
    id: "6",
    name: "Portable Charger",
    price: 29.99,
    image: "/products/6-charger.jpg",
    description: "20000mAh power bank with fast charging support.",
  },
  {
    id: "7",
    name: "Webcam HD",
    price: 59.99,
    image: "/products/7-webcam.jpg",
    description: "1080p webcam with built-in microphone for video calls.",
  },
  {
    id: "8",
    name: "Desk Lamp",
    price: 39.99,
    image: "/products/8-lamp.jpg",
    description: "LED desk lamp with adjustable brightness and color temperature.",
  },
  {
    id: "9",
    name: "Wireless Mouse",
    price: 24.99,
    image: "/products/9-mouse.jpg",
    description: "Ergonomic wireless mouse with silent clicks.",
  },
  {
    id: "10",
    name: "Monitor Arm",
    price: 64.99,
    image: "/products/10-monitor.jpg",
    description: "Gas spring monitor mount for screens up to 32 inches.",
  },
];

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}
