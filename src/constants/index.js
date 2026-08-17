export const CATEGORIES = [
  { id: "laptops", label: "Laptops", icon: "Laptop" },
  { id: "smartphones", label: "Smartphones", icon: "Smartphone" },
  { id: "monitors", label: "Monitors", icon: "Monitor" },
  { id: "gaming", label: "Gaming", icon: "Gamepad2" },
  { id: "audio", label: "Audio", icon: "Headphones" },
  { id: "accessories", label: "Accessories", icon: "Mouse" },
  { id: "tablets", label: "Tablets", icon: "Tablet" },
  { id: "smart-home", label: "Smart Home", icon: "Home" },
];

export const BRANDS = [
  "Apple",
  "Samsung",
  "Google",
  "Dell",
  "Lenovo",
  "ASUS",
  "Microsoft",
  "Xiaomi",
  "Sony",
  "Nintendo",
  "Valve",
  "Logitech",
  "Bose",
  "Sonos",
  "SteelSeries",
  "Anker",
  "Satechi",
  "Elgato",
  "OnePlus",
  "Philips",
  "Ecobee",
  "Roborock",
  "LG",
  "Alienware",
];

export const BUILDER_CATEGORIES = [
  { id: "laptop", label: "Laptop", sourceCategory: "laptops" },
  { id: "monitor", label: "Monitor", sourceCategory: "monitors" },
  { id: "keyboard", label: "Keyboard", sourceCategory: "accessories", keyword: "Keyboard" },
  { id: "mouse", label: "Mouse", sourceCategory: "accessories", keyword: "Mouse" },
  { id: "headset", label: "Headset", sourceCategory: "audio" },
  { id: "webcam", label: "Webcam", sourceCategory: "accessories", keyword: "Webcam" },
  { id: "speaker", label: "Speaker", sourceCategory: "audio", keyword: "Speaker" },
];

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/deals", label: "Deals" },
  { to: "/compare", label: "Compare" },
  { to: "/build-your-setup", label: "Build Your Setup" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export const CURRENCY = "$";
