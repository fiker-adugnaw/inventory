import React, { useState } from 'react';
import api from '../../services/api';
import { FiClock, FiPlus, FiTrash2, FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const AvailabilityManager = () => {
    const [availability, setAvailability] = useState(
        DAYS.map(day => ({ day, slots: [{ start: '09:00', end: '17:00' }], enabled: true }))
    );
    const [loading, setLoading] = useState(false);

    const toggleDay = (index) => {
        const newAvail = [...availability];
        newAvail[index].enabled = !newAvail[index].enabled;
        setAvailability(newAvail);
    };

    const addSlot = (dayIndex) => {
        const newAvail = [...availability];
        newAvail[dayIndex].slots.push({ start: '09:00', end: '17:00' });
        setAvailability(newAvail);
    };

    const updateSlot = (dayIndex, slotIndex, field, value) => {
        const newAvail = [...availability];
        newAvail[dayIndex].slots[slotIndex][field] = value;
        setAvailability(newAvail);
    };

    const removeSlot = (dayIndex, slotIndex) => {
        const newAvail = [...availability];
        newAvail[dayIndex].slots.splice(slotIndex, 1);
        setAvailability(newAvail);
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            await api.put('/appointments/availability', { availability });
            toast.success('Availability protocol updated');
        } catch (err) {
            toast.error('Failed to sync availability');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-8 border-neon-cyan/20">
            <h2 className="text-lg font-black text-white uppercase tracking-tighter mb-8 flex items-center">
                <FiClock className="mr-3 text-neon-cyan" />
                Working Hours Configuration
            </h2>

            <div className="space-y-6">
                {availability.map((dayAvail, dIdx) => (
                    <div key={dayAvail.day} className={`p-5 rounded-2xl border transition-all ${dayAvail.enabled ? 'bg-white/5 border-white/10' : 'bg-black/40 border-transparent opacity-40'}`}>
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <input 
                                    type="checkbox" 
                                    checked={dayAvail.enabled} 
                                    onChange={() => toggleDay(dIdx)}
                                    className="w-4 h-4 rounded border-white/10 bg-black/40 text-neon-cyan focus:ring-neon-cyan"
                                />
                                <span className="text-xs font-black uppercase tracking-widest text-white">{dayAvail.day}</span>
                            </div>
                            {dayAvail.enabled && (
                                <button onClick={() => addSlot(dIdx)} className="text-[10px] text-neon-cyan font-black uppercase tracking-widest flex items-center gap-1 hover:text-white transition-all">
                                    <FiPlus /> Add Slot
                                </button>
                            )}
                        </div>

                        {dayAvail.enabled && (
                            <div className="space-y-3">
                                {dayAvail.slots.map((slot, sIdx) => (
                                    <div key={sIdx} className="flex items-center gap-4">
                                        <input 
                                            type="time" 
                                            value={slot.start} 
                                            onChange={(e) => updateSlot(dIdx, sIdx, 'start', e.target.value)}
                                            className="bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-neon-cyan"
                                        />
                                        <span className="text-gray-600 text-xs">—</span>
                                        <input 
                                            type="time" 
                                            value={slot.end} 
                                            onChange={(e) => updateSlot(dIdx, sIdx, 'end', e.target.value)}
                                            className="bg-black/60 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-neon-cyan"
                                        />
                                        {dayAvail.slots.length > 1 && (
                                            <button onClick={() => removeSlot(dIdx, sIdx)} className="text-neon-red hover:text-white transition-all">
                                                <FiTrash2 size={14} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <button 
                onClick={handleSave}
                disabled={loading}
                className="w-full mt-10 py-4 bg-neon-cyan text-black font-black uppercase tracking-[0.2em] rounded-2xl shadow-neon-cyan shadow-xl hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
                <FiSave /> {loading ? 'Syncing...' : 'Save Availability Protocol'}
            </button>
        </div>
    );
};

export default AvailabilityManager;
