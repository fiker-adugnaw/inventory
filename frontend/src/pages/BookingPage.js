import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { FiCalendar, FiClock, FiShield, FiUser, FiInfo } from 'react-icons/fi';
import { toast } from 'react-toastify';

const BookingPage = () => {
    const { lawyerId } = useParams();
    const navigate = useNavigate();
    const [lawyer, setLawyer] = useState(null);
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notes, setNotes] = useState('');
    const [type, setType] = useState('CONSULTATION');

    useEffect(() => {
        const fetchLawyerAndSlots = async () => {
            try {
                const [lRes, sRes] = await Promise.all([
                    api.get(`/lawyers/${lawyerId}`),
                    api.get(`/appointments/available/${lawyerId}`)
                ]);
                setLawyer(lRes.data.data.lawyer);
                setSlots(sRes.data.data.availability);
            } catch (err) {
                toast.error('Failed to load professional data');
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };
        fetchLawyerAndSlots();
    }, [lawyerId]);

    const handleBooking = async () => {
        if (!selectedSlot) return toast.warning('Please select a time slot');
        
        try {
            await api.post('/appointments', {
                professionalId: lawyerId,
                dateTime: selectedSlot,
                type,
                notes
            });
            toast.success('Appointment requested successfully!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Booking failed');
        }
    };

    if (loading) return <div className="p-20 text-center text-neon-cyan animate-pulse">Initializing Secure Booking Channel...</div>;

    return (
        <div className="max-w-6xl mx-auto p-6 space-y-8 animate-in fade-in zoom-in-95 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Lawyer Profile Card */}
                <div className="glass-card p-8 h-fit border-neon-cyan/20">
                    <div className="flex flex-col items-center text-center">
                        <div className="w-24 h-24 bg-neon-cyan/10 rounded-3xl flex items-center justify-center text-neon-cyan text-4xl font-black mb-4 border border-neon-cyan/20">
                            {lawyer?.fullName?.[0]}
                        </div>
                        <h1 className="text-2xl font-black text-white uppercase tracking-tight">{lawyer?.fullName}</h1>
                        <p className="text-neon-cyan text-xs font-black uppercase tracking-widest mt-1">{lawyer?.specialization}</p>
                        
                        <div className="w-full h-px bg-white/5 my-6"></div>
                        
                        <div className="space-y-4 w-full">
                            <div className="flex items-center text-xs text-silver-gray font-medium">
                                <FiShield className="mr-3 text-neon-cyan" /> Verified Legal Practitioner
                            </div>
                            <div className="flex items-center text-xs text-silver-gray font-medium">
                                <FiUser className="mr-3 text-neon-cyan" /> {lawyer?.experienceYears}+ Years Experience
                            </div>
                        </div>
                    </div>
                </div>

                {/* Booking Interface */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card p-8 border-electric-purple/20">
                        <h2 className="text-lg font-black text-white uppercase tracking-tighter mb-6 flex items-center">
                            <FiCalendar className="mr-2 text-electric-purple" />
                            Select Consultation Window
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                            {slots.length === 0 ? (
                                <p className="col-span-full text-center py-10 text-gray-600 font-black uppercase tracking-widest text-xs italic">
                                    No availability configured by practitioner
                                </p>
                            ) : (
                                // Simplified slot display - in production would use a proper calendar lib
                                [1, 2, 3, 4, 5, 6].map(i => {
                                    const date = new Date();
                                    date.setDate(date.getDate() + i);
                                    date.setHours(10, 0, 0, 0);
                                    const iso = date.toISOString();
                                    
                                    return (
                                        <button 
                                            key={i}
                                            onClick={() => setSelectedSlot(iso)}
                                            className={`p-4 rounded-2xl border text-center transition-all ${
                                                selectedSlot === iso 
                                                ? 'bg-neon-cyan border-neon-cyan text-black shadow-neon-cyan shadow-lg' 
                                                : 'bg-white/5 border-white/10 text-silver-gray hover:border-white/30'
                                            }`}
                                        >
                                            <div className="text-[10px] font-black uppercase">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                                            <div className="text-sm font-black my-1">{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                            <div className="text-[10px] font-bold opacity-60">10:00 AM</div>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block pl-2">Session Type</label>
                                <div className="flex gap-4">
                                    {['CONSULTATION', 'REPRESENTATION', 'ADVISORY'].map(t => (
                                        <button 
                                            key={t}
                                            onClick={() => setType(t)}
                                            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                                                type === t ? 'border-electric-purple text-electric-purple bg-electric-purple/5' : 'border-white/10 text-gray-500'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 block pl-2">Case Summary / Notes</label>
                                <textarea 
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    placeholder="Briefly describe your legal needs..."
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-neon-cyan transition-all h-32"
                                />
                            </div>

                            <div className="p-4 bg-neon-cyan/5 border border-neon-cyan/10 rounded-2xl flex items-start space-x-3">
                                <FiInfo className="text-neon-cyan mt-0.5 shrink-0" />
                                <p className="text-[10px] text-neon-cyan font-black uppercase tracking-tighter leading-relaxed">
                                    Requests are subject to professional confirmation. You will receive an SMS alert once approved.
                                </p>
                            </div>

                            <button 
                                onClick={handleBooking}
                                disabled={!selectedSlot}
                                className="w-full py-5 bg-neon-cyan text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-neon-cyan shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                            >
                                Confirm Request
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
