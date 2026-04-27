import React from 'react';
import { FiCalendar, FiClock, FiVideo, FiMapPin } from 'react-icons/fi';

const UpcomingAppointments = ({ appointments }) => {
    return (
        <div className="glass-card p-6 bg-[var(--bg-secondary)] border-[var(--border-color)] shadow-[var(--card-shadow)]">
            <h2 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight mb-6 flex items-center">
                <FiCalendar className="mr-3 text-ethiopia-green" />
                Scheduled Sessions
            </h2>

            {appointments.length === 0 ? (
                <div className="py-10 text-center bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)]">
                    <p className="text-[10px] text-[var(--text-secondary)] font-black uppercase tracking-widest italic">No Active Schedules</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {appointments.map((app) => (
                        <div key={app._id} className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 hover:border-ethiopia-green/30 transition-all group shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xs font-black text-[var(--text-primary)] group-hover:text-ethiopia-green transition-colors uppercase tracking-tight">{app.professionalId?.fullName}</h3>
                                    <p className="text-[9px] text-[var(--text-secondary)] font-black uppercase tracking-widest opacity-80 mt-1">{app.professionalId?.userType}</p>
                                </div>
                                <span className={`text-[8px] font-black px-2 py-1 rounded uppercase border ${
                                    app.status === 'CONFIRMED' 
                                    ? 'bg-ethiopia-green/10 text-ethiopia-green border-ethiopia-green/20' 
                                    : 'bg-ethiopia-yellow/10 text-ethiopia-yellow border-ethiopia-yellow/20'
                                }`}>
                                    {app.status}
                                </span>
                            </div>

                            <div className="flex items-center gap-6 mt-6 text-[10px] text-[var(--text-secondary)] font-black tracking-widest uppercase">
                                <div className="flex items-center">
                                    <FiClock className="mr-2 text-ethiopia-green" />
                                    <span className="text-[var(--text-primary)]">{new Date(app.dateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                                <div className="flex items-center">
                                    {app.type === 'VIRTUAL' ? <FiVideo className="mr-2 text-ethiopia-green" /> : <FiMapPin className="mr-2 text-ethiopia-green" />}
                                    <span className="text-[var(--text-primary)]">{app.type}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <button className="w-full mt-8 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] hover:border-ethiopia-green hover:text-ethiopia-green text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em] rounded-2xl transition-all shadow-md">
                Scheduling Matrix
            </button>
        </div>
    );
};

export default UpcomingAppointments;
