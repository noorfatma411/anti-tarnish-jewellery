import AudiA6Img from "@/assests/images/Products/Audi A6 Front Windshield.png";
import AudiQ7Img from "@/assests/images/Products/Audi Q7 Side Glass.png";
import BMW5Img from "@/assests/images/Products/BMW 5 Series Windshield.png";
import BMWX5Img from "@/assests/images/Products/BMW X5 Rear Windshield.png";
import JaguarXFImg from "@/assests/images/Products/Jaguar XF Windshield.png";
import MercedesEClassImg from "@/assests/images/Products/Mercedes E-Class Side Glass.png";

export const products = [
  {
    id: 1,
    name: "Jaguar XF Windshield",
    type: "Windshield",
    code: "GF-JAG-XF-WS-001",
    models: "XF 20d, XF 25t",
    price: "38,000",
    image: JaguarXFImg,
  },
  {
    id: 2,
    name: "Audi A6 Front Windshield",
    type: "Windshield",
    code: "GF-AUDI-A6-WS-001",
    models: "A6 45 TFSI, A6 55 TFSI",
    price: "42,000",
    image: AudiA6Img,
  },
  {
    id: 3,
    name: "Mercedes E-Class Side Glass",
    type: "Side",
    code: "GF-MB-EC-SG-001",
    models: "E200, E220d, E300",
    price: "15,000",
    image: MercedesEClassImg,
  },
  {
    id: 4,
    name: "BMW X5 Rear Windshield",
    type: "Rear",
    code: "GF-BMW-X5-RW-001",
    models: "X5 xDrive40i, X5 M50d",
    price: "28,000",
    image: BMWX5Img,
  },
  {
    id: 5,
    name: "Audi Q7 Side Glass",
    type: "Side",
    code: "GF-AUDI-Q7-SG-001",
    models: "Q7 45 TDI, Q7 55 TFSI",
    price: "18,000",
    image: AudiQ7Img,
  },
  {
    id: 6,
    name: "BMW 5 Series Windshield",
    type: "Windshield",
    code: "GF-BMW-5S-WS-001",
    models: "520d, 530d, 530i, 540i",
    price: "35,000",
    image: BMW5Img,
  },
];
