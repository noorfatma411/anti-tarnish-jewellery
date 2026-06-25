import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1A1A1A] text-[#FDFBF7] py-16 font-sans border-t border-[#D4AF37]/20">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-12">
                    {/* Brand Section */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center font-serif font-bold text-2xl text-white shadow-lg">
                                L
                            </div>
                            <div>
                                <h3 className="text-2xl font-serif font-bold leading-none tracking-wide">Lumina</h3>
                                <p className="text-[11px] text-[#D4AF37] mt-1.5 uppercase tracking-widest font-medium">Premium Jewellery</p>
                            </div>
                        </div>
                        <p className="text-[#A0A0A0] text-sm leading-relaxed max-w-[300px] font-light">
                            Elevate your everyday with our premium anti-tarnish, water-resistant jewellery. Designed for elegance, made to last.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <Link 
                                    key={i} 
                                    href="#" 
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-white transition-all duration-300"
                                >
                                    <Icon size={18} />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2 space-y-5">
                        <h4 className="text-lg font-serif font-semibold text-white tracking-wide">Explore</h4>
                        <ul className="space-y-3">
                            {["Our Story", "The Summer Collection", "Gift Cards", "Reviews", "FAQ", "Journal"].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-[#A0A0A0] text-sm hover:text-[#D4AF37] transition-colors font-light">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Shop Categories */}
                    <div className="lg:col-span-3 space-y-5">
                        <h4 className="text-lg font-serif font-semibold text-white tracking-wide">Shop</h4>
                        <ul className="space-y-3">
                            {[
                                "Signature Rings",
                                "Layered Necklaces",
                                "Elegant Earrings",
                                "Classic Bracelets",
                                "Anklets",
                                "Men's Collection"
                            ].map((service) => (
                                <li key={service}>
                                    <Link href="#" className="text-[#A0A0A0] text-sm hover:text-[#D4AF37] transition-colors font-light">
                                        {service}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div className="lg:col-span-3 space-y-5">
                        <h4 className="text-lg font-serif font-semibold text-white tracking-wide">Get in Touch</h4>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4 group">
                                <Phone size={20} className="text-[#D4AF37] mt-0.5" />
                                <div className="text-sm text-[#A0A0A0] space-y-1 font-light group-hover:text-white transition-colors">
                                    <p>+91 98765 43210</p>
                                </div>
                            </li>
                            <li className="flex items-center gap-4 group">
                                <Mail size={20} className="text-[#D4AF37]" />
                                <Link href="mailto:hello@luminajewellery.com" className="text-sm text-[#A0A0A0] font-light group-hover:text-white transition-colors">
                                    hello@luminajewellery.com
                                </Link>
                            </li>
                            <li className="flex items-start gap-4 group">
                                <MapPin size={20} className="text-[#D4AF37] mt-0.5" />
                                <div className="text-sm text-[#A0A0A0] leading-relaxed font-light group-hover:text-white transition-colors">
                                    <p>Lumina Studio, High Street, Mumbai</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-[#A0A0A0] text-sm font-light">
                        © 2026 Lumina Jewellery. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8">
                        {["Privacy Policy", "Terms of Service", "Return Policy"].map((link) => (
                            <Link key={link} href="#" className="text-[#A0A0A0] text-sm hover:text-[#D4AF37] transition-colors font-light">
                                {link}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
