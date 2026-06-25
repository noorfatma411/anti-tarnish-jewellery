import { StaticImageData } from "next/image";

import BhubaneswarImg from "@/assests/images/Cities/Bhubaneswar.png";
import CuttackImg from "@/assests/images/Cities/Cuttack.png";
import KolkataImg from "@/assests/images/Cities/Kolkata.png";

import Manufacturer1 from "@/assests/images/Manufacturer/Image in Anchor (9).png";
import Manufacturer2 from "@/assests/images/Manufacturer/Image in Anchor (10).png";
import Manufacturer3 from "@/assests/images/Manufacturer/Image in Anchor (11).png";
import Manufacturer4 from "@/assests/images/Manufacturer/Image in Anchor (12).png";
import Manufacturer5 from "@/assests/images/Manufacturer/Image in Anchor (13).png";
import Manufacturer6 from "@/assests/images/Manufacturer/Image in Anchor (14).png";
import Manufacturer7 from "@/assests/images/Manufacturer/Image in Anchor (15).png";
import Manufacturer8 from "@/assests/images/Manufacturer/Image in Anchor (16).png";
import Manufacturer9 from "@/assests/images/Manufacturer/Image in Anchor (17).png";

import Model1 from "@/assests/images/Models/Image in Anchor.png";
import Model2 from "@/assests/images/Models/Image in Anchor (1).png";
import Model3 from "@/assests/images/Models/Image in Anchor (2).png";
import Model4 from "@/assests/images/Models/Image in Anchor (3).png";
import Model5 from "@/assests/images/Models/Image in Anchor (4).png";
import Model6 from "@/assests/images/Models/Image in Anchor (5).png";
import Model7 from "@/assests/images/Models/Image in Anchor (6).png";
import Model8 from "@/assests/images/Models/Image in Anchor (7).png";
import Model9 from "@/assests/images/Models/Image in Anchor (8).png";

export interface CarModel {
    id: string;
    name: string;
    image: StaticImageData;
    manufacturerId: string;
}

export interface Manufacturer {
    id: string;
    name: string;
    logo: StaticImageData;
}

export interface CityOption {
    id: string;
    name: string;
    image: StaticImageData;
}

export const models: CarModel[] = [
    // MARUTI MODELS
    { id: "m800", name: "Maruti 800", image: Model1, manufacturerId: "maruti" },
    { id: "omni", name: "Maruti Omni", image: Model1, manufacturerId: "maruti" },
    { id: "gypsy", name: "Maruti Gypsy", image: Model1, manufacturerId: "maruti" },
    { id: "zen", name: "Maruti Zen", image: Model1, manufacturerId: "maruti" },
    { id: "esteem", name: "Maruti Esteem", image: Model1, manufacturerId: "maruti" },
    { id: "baleno_old", name: "Maruti Baleno (Plain)", image: Model1, manufacturerId: "maruti" },
    { id: "baleno_2015", name: "Maruti Baleno (2015)", image: Model1, manufacturerId: "maruti" },
    { id: "baleno_2022", name: "Maruti Baleno (2022)", image: Model1, manufacturerId: "maruti" },
    { id: "fronx", name: "Maruti Fronx", image: Model1, manufacturerId: "maruti" },
    { id: "wagonr_old", name: "Maruti Wagon-R", image: Model1, manufacturerId: "maruti" },
    { id: "wagonr_2010", name: "Wagon-R New (2010)", image: Model1, manufacturerId: "maruti" },
    { id: "wagonr_2018", name: "New Wagon-R (2018)", image: Model1, manufacturerId: "maruti" },
    { id: "alto_old", name: "Maruti Alto", image: Model1, manufacturerId: "maruti" },
    { id: "alto_k10", name: "Maruti Alto K-10", image: Model1, manufacturerId: "maruti" },
    { id: "alto_800", name: "Maruti Alto 800", image: Model1, manufacturerId: "maruti" },
    { id: "invicto", name: "Maruti Invicto", image: Model1, manufacturerId: "maruti" },
    { id: "alto_k10_2015", name: "Maruti Alto K-10 (2015)", image: Model1, manufacturerId: "maruti" },
    { id: "alto_800_2019", name: "Maruti Alto 800 (2019)", image: Model1, manufacturerId: "maruti" },
    { id: "alto_2022", name: "Maruti Alto (2022)", image: Model1, manufacturerId: "maruti" },
    { id: "s_presso", name: "Maruti S-Presso", image: Model1, manufacturerId: "maruti" },
    { id: "eecko", name: "Maruti Versa / Eeco", image: Model1, manufacturerId: "maruti" },
    { id: "swift_old", name: "Maruti Swift", image: Model1, manufacturerId: "maruti" },
    { id: "swift_dzire", name: "Maruti Swift-Dzire", image: Model1, manufacturerId: "maruti" },
    { id: "swift_2011", name: "Maruti New Swift (2011)", image: Model1, manufacturerId: "maruti" },
    { id: "dzire_2012", name: "Maruti New Dzire (2012)", image: Model1, manufacturerId: "maruti" },
    { id: "dzire_2017", name: "Maruti Dzire (2017)", image: Model1, manufacturerId: "maruti" },
    { id: "dzire_2024", name: "Maruti New Dzire (2024)", image: Model1, manufacturerId: "maruti" },
    { id: "swift_2018", name: "Maruti New Swift (2018)", image: Model1, manufacturerId: "maruti" },
    { id: "swift_2024", name: "Maruti New Swift (2024)", image: Model1, manufacturerId: "maruti" },
    { id: "ertiga", name: "Maruti Ertiga", image: Model1, manufacturerId: "maruti" },
    { id: "ertiga_xl6", name: "Maruti Ertiga (2018) / XL6", image: Model1, manufacturerId: "maruti" },
    { id: "sx4", name: "Maruti SX4", image: Model1, manufacturerId: "maruti" },
    { id: "zen_estilo", name: "Maruti Zen Estilo", image: Model1, manufacturerId: "maruti" },
    { id: "a_star", name: "Maruti A-Star", image: Model1, manufacturerId: "maruti" },
    { id: "ritz", name: "Maruti Ritz", image: Model1, manufacturerId: "maruti" },
    { id: "jimny", name: "Maruti Jimny", image: Model1, manufacturerId: "maruti" },
    { id: "celerio", name: "Maruti Celerio", image: Model1, manufacturerId: "maruti" },
    { id: "celerio_new", name: "Maruti New Celerio", image: Model1, manufacturerId: "maruti" },
    { id: "ciaz", name: "Maruti Ciaz", image: Model1, manufacturerId: "maruti" },
    { id: "carry", name: "Maruti Carry", image: Model1, manufacturerId: "maruti" },
    { id: "s_cross", name: "Maruti S-Cross", image: Model1, manufacturerId: "maruti" },
    { id: "brezza", name: "Maruti Vitara Brezza", image: Model1, manufacturerId: "maruti" },
    { id: "brezza_2022", name: "Maruti Brezza (2022)", image: Model1, manufacturerId: "maruti" },
    { id: "grand_vitara", name: "Maruti Grand Vitara (2022)", image: Model1, manufacturerId: "maruti" },
    { id: "ignis", name: "Maruti Ignis", image: Model1, manufacturerId: "maruti" },

    // HYUNDAI MODELS
    { id: "verna", name: "Hyundai Verna", image: Model2, manufacturerId: "hyundai" },
    { id: "verna_2012", name: "Hyundai Verna Fluidic (2012)", image: Model2, manufacturerId: "hyundai" },
    { id: "verna_2017", name: "Hyundai Verna Fluidic (2017)", image: Model2, manufacturerId: "hyundai" },
    { id: "verna_2023", name: "Hyundai Verna Fluidic (2023)", image: Model2, manufacturerId: "hyundai" },
    { id: "accent", name: "Hyundai Accent", image: Model2, manufacturerId: "hyundai" },
    { id: "eon", name: "Hyundai Eon", image: Model2, manufacturerId: "hyundai" },
    { id: "getz", name: "Hyundai Getz", image: Model2, manufacturerId: "hyundai" },
    { id: "i10", name: "Hyundai i10", image: Model2, manufacturerId: "hyundai" },
    { id: "i10_grand", name: "Hyundai i10 Grand", image: Model2, manufacturerId: "hyundai" },
    { id: "xcent", name: "Hyundai Xcent", image: Model2, manufacturerId: "hyundai" },
    { id: "i20", name: "Hyundai i20", image: Model2, manufacturerId: "hyundai" },
    { id: "i20_elite", name: "Hyundai i20 Elite", image: Model2, manufacturerId: "hyundai" },
    { id: "i20_2020", name: "Hyundai i20 (2020)", image: Model2, manufacturerId: "hyundai" },
    { id: "elantra_2006", name: "Hyundai Elantra (2006-2010)", image: Model2, manufacturerId: "hyundai" },
    { id: "elantra_2011", name: "Hyundai Elantra (2011-2015)", image: Model2, manufacturerId: "hyundai" },
    { id: "elantra_2016", name: "Hyundai Elantra (2016-2020)", image: Model2, manufacturerId: "hyundai" },
    { id: "santro", name: "Hyundai Santro", image: Model2, manufacturerId: "hyundai" },
    { id: "santro_xing", name: "Hyundai Santro - Xing", image: Model2, manufacturerId: "hyundai" },
    { id: "santro_new", name: "Hyundai Santro - New", image: Model2, manufacturerId: "hyundai" },
    { id: "i10_nios", name: "Hyundai i10 Grand Nios", image: Model2, manufacturerId: "hyundai" },
    { id: "aura", name: "Hyundai Aura", image: Model2, manufacturerId: "hyundai" },
    { id: "sonata", name: "Hyundai Sonata", image: Model2, manufacturerId: "hyundai" },
    { id: "sonata_embera", name: "Hyundai Sonata - Embera", image: Model2, manufacturerId: "hyundai" },
    { id: "creta", name: "Hyundai Creta", image: Model2, manufacturerId: "hyundai" },

    // MAHINDRA MODELS
    { id: "scorpio_hawk", name: "Mahindra Scorpio Hawk", image: Model7, manufacturerId: "mahindra" },
    { id: "scorpio_old", name: "Mahindra Scorpio (Old)", image: Model7, manufacturerId: "mahindra" },
    { id: "scorpio_2014", name: "Mahindra Scorpio (2014)", image: Model7, manufacturerId: "mahindra" },
    { id: "scorpio_2022", name: "Mahindra Scorpio (2022)", image: Model7, manufacturerId: "mahindra" },
    { id: "xylo", name: "Mahindra Xylo", image: Model7, manufacturerId: "mahindra" },
    { id: "genio", name: "Mahindra Genio", image: Model7, manufacturerId: "mahindra" },
    { id: "xuv500", name: "Mahindra XUV 500", image: Model7, manufacturerId: "mahindra" },
    { id: "xuv500_2018", name: "Mahindra XUV 500 (2018)", image: Model7, manufacturerId: "mahindra" },
    { id: "xuv300", name: "Mahindra XUV 300 (2019)", image: Model7, manufacturerId: "mahindra" },
    { id: "xuv3x0", name: "Mahindra XUV 3X0", image: Model7, manufacturerId: "mahindra" },
    { id: "xuv400", name: "Mahindra XUV 400", image: Model7, manufacturerId: "mahindra" },
    { id: "xuv700", name: "Mahindra XUV 700", image: Model7, manufacturerId: "mahindra" },
    { id: "thar_2020", name: "Mahindra Thar (2020)", image: Model7, manufacturerId: "mahindra" },
    { id: "thar_roxx", name: "Mahindra Thar Roxx", image: Model7, manufacturerId: "mahindra" },
    { id: "bolero", name: "Mahindra Bolero", image: Model7, manufacturerId: "mahindra" },
    { id: "bolero_2022", name: "Mahindra Bolero (2022)", image: Model7, manufacturerId: "mahindra" },
    { id: "mahindra_540", name: "Mahindra 540 / Armada", image: Model7, manufacturerId: "mahindra" },
    { id: "mahindra_logan", name: "Mahindra Logan", image: Model7, manufacturerId: "mahindra" },
    { id: "mahindra_verito", name: "Mahindra Verito-Vibe", image: Model7, manufacturerId: "mahindra" },
    { id: "mahindra_kuv100", name: "Mahindra KUV 100", image: Model7, manufacturerId: "mahindra" },
    { id: "mahindra_tuv300", name: "Mahindra TUV 300", image: Model7, manufacturerId: "mahindra" },
    { id: "mahindra_jeeto", name: "Mahindra Jeeto", image: Model7, manufacturerId: "mahindra" },

    // TATA MODELS
    { id: "tata_indica", name: "Tata Indica", image: Model4, manufacturerId: "tata" },
    { id: "tata_indigo", name: "Tata Indigo", image: Model4, manufacturerId: "tata" },
    { id: "tata_vista", name: "Tata Indica - Vista", image: Model4, manufacturerId: "tata" },
    { id: "tata_zest", name: "Tata Zest", image: Model4, manufacturerId: "tata" },
    { id: "tata_bolt", name: "Tata Bolt", image: Model4, manufacturerId: "tata" },
    { id: "tata_altroz", name: "Tata Altroz", image: Model4, manufacturerId: "tata" },
    { id: "tata_safari", name: "Tata Safari / Dicor", image: Model4, manufacturerId: "tata" },
    { id: "tata_safari_2021", name: "Tata Safari (2021)", image: Model4, manufacturerId: "tata" },
    { id: "tata_nexon", name: "Tata Nexon", image: Model4, manufacturerId: "tata" },
    { id: "tata_curvv", name: "Tata Nexon Curvv", image: Model4, manufacturerId: "tata" },
    { id: "tata_harrier", name: "Tata Harrier", image: Model4, manufacturerId: "tata" },
    { id: "tata_punch", name: "Tata Punch", image: Model4, manufacturerId: "tata" },
    { id: "tata_tiago", name: "Tata Tiago", image: Model4, manufacturerId: "tata" },
    { id: "tata_tigor", name: "Tata Tigor", image: Model4, manufacturerId: "tata" },
    { id: "tata_sumo", name: "Tata Sumo", image: Model4, manufacturerId: "tata" },
    { id: "tata_nano", name: "Tata Nano", image: Model4, manufacturerId: "tata" },
    { id: "tata_ace", name: "Tata Ace / Magic", image: Model4, manufacturerId: "tata" },

    // HONDA MODELS
    { id: "honda_city_old", name: "Honda City Old (Type I)", image: Model3, manufacturerId: "honda" },
    { id: "honda_city_2008", name: "Honda City (Type III)", image: Model3, manufacturerId: "honda" },
    { id: "honda_city_2014", name: "Honda City (Type IV)", image: Model3, manufacturerId: "honda" },
    { id: "honda_city_2020", name: "Honda City (Type VI)", image: Model3, manufacturerId: "honda" },
    { id: "honda_city_2023", name: "Honda City (Type VIII)", image: Model3, manufacturerId: "honda" },
    { id: "honda_amaze", name: "Honda Amaze", image: Model3, manufacturerId: "honda" },
    { id: "honda_amaze_2024", name: "Honda Amaze (2024)", image: Model3, manufacturerId: "honda" },
    { id: "honda_civic", name: "Honda Civic", image: Model3, manufacturerId: "honda" },
    { id: "honda_accord", name: "Honda Accord", image: Model3, manufacturerId: "honda" },
    { id: "honda_elevate", name: "Honda Elevate", image: Model3, manufacturerId: "honda" },
    { id: "honda_brv", name: "Honda BR-V", image: Model3, manufacturerId: "honda" },

    // TOYOTA MODELS
    { id: "toyota_innova", name: "Toyota Innova", image: Model1, manufacturerId: "toyota" },
    { id: "toyota_crysta", name: "Toyota Innova Crysta", image: Model1, manufacturerId: "toyota" },
    { id: "toyota_hycross", name: "Toyota Innova Hycross", image: Model1, manufacturerId: "toyota" },
    { id: "toyota_fortuner", name: "Toyota Fortuner", image: Model1, manufacturerId: "toyota" },
    { id: "toyota_glanza", name: "Toyota Glanza", image: Model1, manufacturerId: "toyota" },
    { id: "toyota_etios", name: "Toyota Etios", image: Model1, manufacturerId: "toyota" },
    { id: "toyota_hyryder", name: "Toyota Hyryder", image: Model1, manufacturerId: "toyota" },

    // KIA & MG
    { id: "kia_seltos", name: "KIA Seltos", image: Model2, manufacturerId: "kia" },
    { id: "kia_sonet", name: "KIA Sonet", image: Model2, manufacturerId: "kia" },
    { id: "kia_carens", name: "KIA Carens", image: Model2, manufacturerId: "kia" },
    { id: "mg_hector", name: "MG Hector", image: Model3, manufacturerId: "mg" },
    { id: "mg_astor", name: "MG Astor", image: Model3, manufacturerId: "mg" },
    { id: "mg_comet", name: "MG Comet", image: Model3, manufacturerId: "mg" },

    // FORD MODELS
    { id: "ford_figo", name: "Ford Figo", image: Model5, manufacturerId: "ford" },
    { id: "ford_aspire", name: "Ford Figo Aspire", image: Model5, manufacturerId: "ford" },
    { id: "ford_ecosport", name: "Ford Ecosport", image: Model5, manufacturerId: "ford" },
    { id: "ford_endevour", name: "Ford Endevour", image: Model5, manufacturerId: "ford" },
    { id: "ford_fiesta", name: "Ford Fiesta", image: Model5, manufacturerId: "ford" },

    // VW & SKODA
    { id: "vw_polo", name: "Volkswagon Polo", image: Model6, manufacturerId: "vw" },
    { id: "vw_vento", name: "Volkswagon Vento", image: Model6, manufacturerId: "vw" },
    { id: "vw_virtus", name: "Volkswagon Virtus", image: Model6, manufacturerId: "vw" },
    { id: "vw_taigun", name: "Volkswagon Taigun", image: Model6, manufacturerId: "vw" },
    { id: "skoda_kushaq", name: "Skoda Kushaq", image: Model2, manufacturerId: "skoda" },
    { id: "skoda_slavia", name: "Skoda Slavia", image: Model2, manufacturerId: "skoda" },
    { id: "skoda_octavia", name: "Skoda Octavia", image: Model2, manufacturerId: "skoda" },
    { id: "skoda_superb", name: "Skoda Superb", image: Model2, manufacturerId: "skoda" },
    { id: "skoda_rapid", name: "Skoda Rapid", image: Model2, manufacturerId: "skoda" },

    // RENAULT & NISSAN
    { id: "renault_duster", name: "Renault Duster", image: Model8, manufacturerId: "renault" },
    { id: "renault_kwid", name: "Renault Kwid", image: Model8, manufacturerId: "renault" },
    { id: "renault_kiger", name: "Renault Kiger", image: Model8, manufacturerId: "renault" },
    { id: "renault_triber", name: "Renault Triber", image: Model8, manufacturerId: "renault" },
    { id: "nissan_magnite", name: "Nissan Magnite", image: Model1, manufacturerId: "nissan" },
    { id: "nissan_sunny", name: "Nissan Sunny", image: Model1, manufacturerId: "nissan" },
    { id: "datsun_go", name: "Datsun Go", image: Model1, manufacturerId: "nissan" },

    // LUXURY & OTHERS
    { id: "audi_a4", name: "Audi A4", image: Model3, manufacturerId: "audi" },
    { id: "audi_q3", name: "Audi Q3", image: Model3, manufacturerId: "audi" },
    { id: "bmw_3", name: "BMW 3 Series", image: Model2, manufacturerId: "bmw" },
    { id: "bmw_5", name: "BMW 5 Series", image: Model2, manufacturerId: "bmw" },
    { id: "merc_c", name: "Mercedes C-Class", image: Model1, manufacturerId: "mercedes" },
    { id: "merc_e", name: "Mercedes E-Class", image: Model1, manufacturerId: "mercedes" },
    { id: "jeep_compass", name: "Jeep Compass", image: Model3, manufacturerId: "jeep" },
    { id: "mitsubishi_pajero", name: "Mitsubishi Pajero", image: Model4, manufacturerId: "mitsubishi" },

    // BUS & COMMERCIAL (SPECIFIC)
    { id: "bus_marcopolo", name: "Tata Marcopolo Bus", image: Model1, manufacturerId: "bus" },
    { id: "bus_volvo_9400", name: "Volvo 9400 Bus", image: Model1, manufacturerId: "bus" },
    { id: "bus_eicher_skyline", name: "Eicher Skyline Bus", image: Model1, manufacturerId: "bus" },
    { id: "bus_mahindra_cruzio", name: "Mahindra Cruzio Bus", image: Model1, manufacturerId: "bus" },

    { id: "generic_earth", name: "All Models", image: Model1, manufacturerId: "earthmover" },
];

export const manufacturers: Manufacturer[] = [
    { id: "maruti", name: "Maruti", logo: Manufacturer1 },
    { id: "hyundai", name: "Hyundai", logo: Manufacturer2 },
    { id: "mahindra", name: "Mahindra & Mahindra", logo: Manufacturer7 },
    { id: "tata", name: "Tata Motors", logo: Manufacturer4 },
    { id: "honda", name: "Honda", logo: Manufacturer3 },
    { id: "gm", name: "General Motors", logo: Manufacturer9 },
    { id: "toyota", name: "Toyota Motors", logo: Manufacturer1 },
    { id: "kia", name: "KIA Motors", logo: Manufacturer2 },
    { id: "mg", name: "MG Motors", logo: Manufacturer3 },
    { id: "ford", name: "Ford", logo: Manufacturer5 },
    { id: "vw", name: "Volkswagon", logo: Manufacturer6 },
    { id: "skoda", name: "Skoda", logo: Manufacturer2 },
    { id: "renault", name: "Renault", logo: Manufacturer8 },
    { id: "nissan", name: "Nissan", logo: Manufacturer1 },
    { id: "fiat", name: "Fiat Motors", logo: Manufacturer2 },
    { id: "jeep", name: "Jeep", logo: Manufacturer3 },
    { id: "mitsubishi", name: "Mitsubishi", logo: Manufacturer4 },
    { id: "daewoo", name: "Daewoo", logo: Manufacturer5 },
    { id: "rhino", name: "Rhino (ICML)", logo: Manufacturer6 },
    { id: "3wheeler", name: "Three-Wheelers", logo: Manufacturer7 },
    { id: "earthmover", name: "Earth Movers", logo: Manufacturer8 },
    { id: "eicher", name: "Eicher Motors", logo: Manufacturer4 },
    { id: "multix", name: "Eicher Polaris (Multix)", logo: Manufacturer5 },
    { id: "ashok", name: "Ashok Leyland", logo: Manufacturer6 },
    { id: "force", name: "Force Motors", logo: Manufacturer7 },
    { id: "volvo", name: "Volvo", logo: Manufacturer8 },
    { id: "benz", name: "Bharat Benz", logo: Manufacturer9 },
    { id: "mazda", name: "Swaraj Mazda", logo: Manufacturer1 },
    { id: "isuzu", name: "Isuzu", logo: Manufacturer2 },
    { id: "bus", name: "Passenger Carrier Buses", logo: Manufacturer1 },
    { id: "solar", name: "AIS Solar Range", logo: Manufacturer2 },
    { id: "adhesive", name: "Adhesive Product", logo: Manufacturer3 },
    { id: "highend", name: "AIS High End Range", logo: Manufacturer4 },
    { id: "wiper", name: "Wiper Blades", logo: Manufacturer5 },
    { id: "ultrawipe", name: "AIS Ultrawipe", logo: Manufacturer6 },
    { id: "wiperchart", name: "Wiper Application Chart", logo: Manufacturer7 },
    { id: "ultraft", name: "AIS Ultraft Molding", logo: Manufacturer8 },
];

export const cities: CityOption[] = [
    { id: "bhubaneswar", name: "Bhubaneswar", image: BhubaneswarImg },
    { id: "cuttack", name: "Cuttack", image: CuttackImg },
    { id: "kolkata", name: "Kolkata", image: KolkataImg },
];
