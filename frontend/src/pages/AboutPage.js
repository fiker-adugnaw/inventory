import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { FiCpu, FiShield, FiUsers, FiMessageCircle, FiCheckCircle } from 'react-icons/fi';
import { useLanguage } from '../hooks/useLanguage';

const AboutPage = () => {
    const { language } = useLanguage();

    const t = {
        English: {
            title: 'AI-Driven Justice in Ethiopia',
            subtitle: 'Revolutionizing the legal landscape with advanced intelligence and accessibility.',
            mission: 'Our mission is to bridge the gap between complex legal systems and the citizens who need them. By leveraging the Gemini 1.5 Pro core, we provide instant, accurate, and bilingual legal assistance across the country.',
            features: [
                { icon: <FiCpu />, title: 'Neural Legal Assistant', desc: 'Instant analysis of Ethiopian Civil and Criminal codes using deep-space intelligence.' },
                { icon: <FiShield />, title: 'Encrypted Evidence', desc: 'Your legal data is protected by quantum-grade encryption protocols.' },
                { icon: <FiUsers />, title: 'Verified Network', desc: 'Direct connection to authorized Federal and Regional Bar lawyers.' },
                { icon: <FiMessageCircle />, title: 'Open Forum', desc: 'A community-driven space for legal discourse and peer support.' }
            ],
            visionTitle: 'The Future of Law',
            visionDesc: 'We envision a world where justice is not a luxury but a fundamental right, accessible with a single click from any region in Ethiopia.'
        },
        Amharic: {
            title: 'በኢትዮጵያ በአርቴፊሻል ኢንተለጀንስ የታገዘ ፍትህ',
            subtitle: 'የህግ አገልግሎትን በላቀ እውቀት እና ተደራሽነት ማዘመን።',
            mission: 'ዓላማችን ውስብስብ የህግ ሥርዓቶችን እና እርዳታ ለሚሹ ዜጎች መካከል ያለውን ልዩነት ማጥበብ ነው። የጌሚኒ 1.5 ፕሮ ኮርን በመጠቀም በመላው ሀገሪቱ ፈጣን፣ ትክክለኛ እና በሁለት ቋንቋዎች የህግ ድጋፍ እንሰጣለን።',
            features: [
                { icon: <FiCpu />, title: 'የኤአይ የህግ ረዳት', desc: 'በጥልቅ እውቀት የታገዘ የኢትዮጵያ ሲቪል እና የወንጀል ህጎች ፈጣን ትንተና።' },
                { icon: <FiShield />, title: 'የተመሰጠረ ማስረጃ', desc: 'የእርስዎ የህግ መረጃ በከፍተኛ የደህንነት ፕሮቶኮሎች ይጠበቃል።' },
                { icon: <FiUsers />, title: 'የተረጋገጠ አውታረ መረብ', desc: 'ከፌዴራል እና ከክልል ጠበቆች ማህበር ከተረጋገጡ ጠበቆች ጋር ቀጥተኛ ግንኙነት።' },
                { icon: <FiMessageCircle />, title: 'ክፍት የህግ መድረክ', desc: 'ለህግ ውይይት እና ለማህበረሰብ ድጋፍ የተዘጋጀ ሰፊ ቦታ።' }
            ],
            visionTitle: 'የህግ የወደፊት ሁኔታ',
            visionDesc: 'ፍትህ የቅንጦት ሳይሆን መሰረታዊ መብት ሆኖ በኢትዮጵያ ከየትኛውም ክልል በአንድ ጠቅታ የሚገኝበትን ዓለም እንመኛለን።'
        }
    };

    const content = t[language] || t.English;

    return (
        <MainLayout>
            <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 0' }}>
                <div style={{ textAlign: 'center', marginBottom: 60 }}>
                    <div className="status-badge status-active" style={{ marginBottom: 16 }}>
                        <FiCheckCircle size={12} /> GLOBAL JUSTICE PROTOCOL v2.0
                    </div>
                    <h1 style={{ fontSize: 44, fontWeight: 900, marginBottom: 20, color: 'white', letterSpacing: -1 }}>
                        {content.title}
                    </h1>
                    <p style={{ fontSize: 20, color: 'var(--neon-cyan)', fontWeight: 600, maxWidth: 800, margin: '0 auto' }}>
                        {content.subtitle}
                    </p>
                </div>

                <div className="card" style={{ marginBottom: 40, borderLeft: '4px solid var(--electric-purple)', padding: 40 }}>
                    <h3 style={{ fontSize: 24, fontWeight: 800, marginBottom: 20, color: 'white' }}>Our Mission</h3>
                    <p style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--silver-gray)', opacity: 0.9 }}>
                        {content.mission}
                    </p>
                </div>

                <div className="grid-2" style={{ gap: 24, marginBottom: 60 }}>
                    {content.features.map((f, i) => (
                        <div key={i} className="card" style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                            <div style={{ 
                                width: 50, 
                                height: 50, 
                                borderRadius: 12, 
                                background: 'rgba(0,255,255,0.05)', 
                                color: 'var(--neon-cyan)', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                fontSize: 24,
                                flexShrink: 0,
                                boxShadow: '0 0 10px var(--neon-cyan-glow)'
                            }}>
                                {f.icon}
                            </div>
                            <div>
                                <h4 style={{ fontSize: 18, fontWeight: 800, color: 'white', marginBottom: 8 }}>{f.title}</h4>
                                <p style={{ fontSize: 14, color: 'var(--silver-gray)', lineHeight: 1.6, opacity: 0.8 }}>{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ 
                    textAlign: 'center', 
                    padding: 60, 
                    background: 'radial-gradient(circle at 50% 50%, rgba(138,43,226,0.1) 0%, transparent 70%)',
                    borderRadius: 24,
                    border: '1px solid var(--border-color)'
                }}>
                    <h3 style={{ fontSize: 28, fontWeight: 900, color: 'white', marginBottom: 16 }}>{content.visionTitle}</h3>
                    <p style={{ fontSize: 18, color: 'var(--silver-gray)', maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>
                        {content.visionDesc}
                    </p>
                </div>
            </div>
        </MainLayout>
    );
};

export default AboutPage;
