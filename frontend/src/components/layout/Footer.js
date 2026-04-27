import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';

const Footer = () => {
    const { language } = useLanguage();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-ethiopia-green flex items-center justify-center rounded-sm">
                                <span className="text-white font-bold text-lg">L</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-[var(--text-primary)]">LegalAI</span>
                        </Link>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                            {language === 'Amharic' 
                                ? 'በኢትዮጵያ ውስጥ የመጀመሪያው በAI የተደገፈ የህግ ረዳት እና የጠበቆች ማውጫ።' 
                                : 'The premier AI-driven legal assistance and professional networking platform in the Federal Democratic Republic of Ethiopia.'}
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] mb-6">Platform</h4>
                        <ul className="space-y-4">
                            <li><Link to="/" className="text-sm text-[var(--text-secondary)] hover:text-ethiopia-green transition-colors">Home</Link></li>
                            <li><Link to="/about" className="text-sm text-[var(--text-secondary)] hover:text-ethiopia-green transition-colors">About Us</Link></li>
                            <li><Link to="/forum" className="text-sm text-[var(--text-secondary)] hover:text-ethiopia-green transition-colors">Legal Forum</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] mb-6">Resources</h4>
                        <ul className="space-y-4">
                            <li><Link to="/directory" className="text-sm text-[var(--text-secondary)] hover:text-ethiopia-green transition-colors">Lawyer Directory</Link></li>
                            <li><Link to="/docs" className="text-sm text-[var(--text-secondary)] hover:text-ethiopia-green transition-colors">Legal Documentation</Link></li>
                            <li><Link to="/ai-consultations" className="text-sm text-[var(--text-secondary)] hover:text-ethiopia-green transition-colors">AI Consultation</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--text-primary)] mb-6">Contact</h4>
                        <ul className="space-y-4 text-sm text-[var(--text-secondary)]">
                            <li>Addis Ababa, Ethiopia</li>
                            <li>contact@legalai.et</li>
                            <li>+251 11 123 4567</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-[var(--border-color)] flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-xs text-[var(--text-secondary)]">
                        © {currentYear} LegalAI Ethiopia. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link to="/privacy" className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Privacy Policy</Link>
                        <Link to="/terms" className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
