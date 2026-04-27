import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import FindLawyer from '../components/client/FindLawyer';
import LawyerProfile from '../components/lawyer/LawyerProfile';
import BookingCalendar from '../components/appointments/BookingCalendar';

const SmartMatchingPage = () => {
    const [view, setView] = useState('list'); // 'list', 'profile', 'book'
    const [selectedLawyer, setSelectedLawyer] = useState(null);

    const handleViewProfile = (lawyerId) => {
        // Mocking lawyer data for now
        setSelectedLawyer({
            _id: lawyerId,
            fullName: 'Dr. Abebe Bikila',
            region: 'Addis Ababa',
            lawyerProfile: {
                bio: 'Specialist in Ethiopian Federal Law with over 15 years of experience in corporate and civil litigation.',
                practiceAreas: ['Corporate Law', 'Property Dispute', 'Civil Rights'],
                yearsOfExperience: 15,
                education: 'PhD in Law, Addis Ababa University',
                languages: ['Amharic', 'English']
            },
            averageRating: 4.9
        });
        setView('profile');
    };

    const handleBook = (lawyer) => {
        setSelectedLawyer(lawyer);
        setView('book');
    };

    return (
        <MainLayout>
            <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-[var(--text-primary)] uppercase tracking-tight">
                        {view === 'list' && <>Smart <span className="text-ethiopia-green">Lawyer Matching</span></>}
                        {view === 'profile' && <>Lawyer <span className="text-ethiopia-green">Profile</span></>}
                        {view === 'book' && <>Book <span className="text-ethiopia-green">Session</span></>}
                    </h2>
                    {view !== 'list' && (
                        <button 
                            className="flex items-center gap-2 px-6 py-3 border border-[var(--border-color)] text-[var(--text-secondary)] font-black uppercase text-xs rounded-xl hover:bg-[var(--bg-secondary)] hover:text-ethiopia-green transition-all" 
                            onClick={() => setView('list')}
                        >
                            Return to Matrix
                        </button>
                    )}
                </div>

                <div className="relative">
                    {view === 'list' && (
                        <div className="bg-[var(--bg-primary)] rounded-3xl overflow-hidden">
                            <FindLawyer 
                                onViewProfile={handleViewProfile} 
                                onBook={handleBook} 
                            />
                        </div>
                    )}

                    {view === 'profile' && selectedLawyer && (
                        <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-5">
                            <LawyerProfile 
                                lawyer={selectedLawyer} 
                                onBook={() => setView('book')} 
                            />
                        </div>
                    )}

                    {view === 'book' && selectedLawyer && (
                        <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-5">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                <div className="lg:col-span-8 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-3xl p-8 shadow-xl">
                                    <BookingCalendar lawyerId={selectedLawyer._id} />
                                </div>
                                
                                <div className="lg:col-span-4 space-y-6">
                                    <div className="glass-card bg-[var(--bg-secondary)] border-[var(--border-color)] p-8 relative overflow-hidden">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-ethiopia-green"></div>
                                        <h3 className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.3em] mb-6">Operator Details</h3>
                                        <div className="flex gap-4 items-center mb-8">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-ethiopia-green to-ethiopia-yellow text-white flex items-center justify-center text-xl font-black shadow-lg">
                                                {selectedLawyer.fullName[0]}
                                            </div>
                                            <div>
                                                <div className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight">{selectedLawyer.fullName}</div>
                                                <div className="text-[9px] text-ethiopia-green font-bold uppercase tracking-widest mt-1">{selectedLawyer.region}</div>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl text-[11px] text-[var(--text-secondary)] font-medium leading-relaxed uppercase tracking-tighter">
                                            Select an available temporal slot from the neural grid to initialize your consultation.
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default SmartMatchingPage;
