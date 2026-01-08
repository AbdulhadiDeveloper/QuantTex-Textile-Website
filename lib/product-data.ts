export type Product = {
  id: string;
  name: string;
  category: string;
  code: string;
  stock: "In Stock" | "Low Stock" | "Made to Order";
};

export const categories = [
  "All Categories",
  "Spinning Machinery",
  "Weaving Spares",
  "Autoconer Parts",
  "Carding Systems",
  "Electronic Boards",
  "Rubber Aprons",
];

export const products: Product[] = [
  { id: "1", name: "Rotor Cup OE-45mm", category: "Spinning Machinery", code: "SP-204", stock: "In Stock" },
  { id: "2", name: "Top Roller Bearing Series A", category: "Spinning Machinery", code: "SP-882", stock: "In Stock" },
  { id: "3", name: "Ceramic Nozzle Insert", category: "Spinning Machinery", code: "SP-991", stock: "Low Stock" },
  { id: "4", name: "Heald Wire 330mm", category: "Weaving Spares", code: "WV-102", stock: "In Stock" },
  { id: "5", name: "Rapier Tape Head GT", category: "Weaving Spares", code: "WV-440", stock: "Made to Order" },
  { id: "6", name: "Wax Roll Shaft", category: "Autoconer Parts", code: "AC-112", stock: "In Stock" },
  { id: "7", name: "Drum Motor Inverter", category: "Autoconer Parts", code: "AC-559", stock: "Low Stock" },
  { id: "8", name: "Flat Top Chain", category: "Carding Systems", code: "CD-331", stock: "In Stock" },
  { id: "9", name: "Stationary Flat Bar", category: "Carding Systems", code: "CD-002", stock: "Made to Order" },
  { id: "10", name: "Main Control PCB V2", category: "Electronic Boards", code: "EL-990", stock: "Low Stock" },
  { id: "11", name: "Textured Apron 45x70", category: "Rubber Aprons", code: "RA-120", stock: "In Stock" },
  { id: "12", name: "Drafting Cot Soft-Touch", category: "Rubber Aprons", code: "RA-550", stock: "In Stock" },
];