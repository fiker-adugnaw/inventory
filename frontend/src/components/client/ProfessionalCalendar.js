import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FiCalendar, FiClock, FiCheck, FiX, FiRefreshCw } from 'react-icons/fi';
import { toast } from 'react-toastify';

const ProfessionalCalendar = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchAppointments = async () => {
        try {
            const res = await api.get('/appointments/my');
            setAppointments(res.data.data.appointments);
        } catch (err) {
            toast.error('Failed to sync schedules');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleStatus = async (id, action) => {
        try {
            await api.put(`/appointments/${id}/${action}`);
            toast.success(`Session ${action}ed`);
            fetchAppointments();
        } catch (err) {
            toast.error(`Failed to ${action} session`);
        }
    };

    if (loading) return <div className="p-10 animate-pulse text-neon-cyan">Syncing Neural Schedule...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center">
                    <FiCalendar className="mr-3 text-neon-cyan" />
                    Session Matrix
                </h2>
                <button onClick={fetchAppointments} className="p-2 text-gray-500 hover:text-white transition-all">
                    <FiRefreshCw size={18} />
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {appointments.length === 0 ? (
                    <div className="glass-card p-20 text-center border-white/5">
                        <p className="text-gray-600 font-black uppercase tracking-[0.2em] text-xs italic">No active neural links scheduled</p>
                    </div>
                ) : (
                    appointments.map((app) => (
                        <div key={app._id} className="glass-card p-6 border-white/5 hover:border-neon-cyan/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center space-x-6">
                                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-silver-gray border border-white/10 font-black">
                                    {new Date(app.dateTime).getDate()}
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-base uppercase tracking-tight">{app.clientId?.fullName}</h3>
                                    <div className="flex items-center text-[10px] text-neon-cyan font-black uppercase tracking-widest mt-1">
                                        <FiClock className="mr-1.5" />
                                        {new Date(app.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — {app.type}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {app.status === 'PENDING' ? (
                                    <>
                                        <button 
                                            onClick={() => handleStatus(app._id, 'confirm')}
                                            className="px-6 py-2 bg-neon-cyan text-black text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-neon-cyan/10 hover:scale-105 transition-all flex items-center gap-2"
                                        >
                                            <FiCheck /> Confirm
                                        </button>
                                        <button 
                                            onClick={() => handleStatus(app._id, 'cancel')}
                                            className="px-6 py-2 border border-neon-red/20 text-neon-red text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-neon-red/10 transition-all flex items-center gap-2"
                                        >
                                            <FiX /> Decline
                                        </button>
                                    </>
                                ) : (
                                    <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${
                                        app.status === 'CONFIRMED' ? 'border-neon-cyan/40 text-neon-cyan bg-neon-cyan/5' : 'border-gray-800 text-gray-700 bg-black/40'
                                    }`}>
                                        {app.status}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ProfessionalCalendar;
