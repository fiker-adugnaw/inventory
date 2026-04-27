import React, { useState } from 'react';
import { FiClock, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DEFAULT_HOURS = DAYS.map(day => ({ day, available: day !== 'Sunday', startTime: '09:00', endTime: '17:00' }));

const AvailabilityManager = ({ initialSchedule, onSave, loading }) => {
    const [schedule, setSchedule] = useState(initialSchedule || DEFAULT_HOURS);
    const [saved, setSaved] = useState(false);

    const toggle = (i) => setSchedule(s => s.map((d, idx) => idx === i ? { ...d, available: !d.available } : d));
    const update = (i, field, val) => setSchedule(s => s.map((d, idx) => idx === i ? { ...d, [field]: val } : d));

    const handleSave = async () => {
        await onSave?.(schedule);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}><FiClock />Availability Schedule</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 20 }}>Set your weekly availability for appointments.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {schedule.map((row, i) => (
                    <div key={row.day} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 10, background: row.available ? '#F0FDF4' : '#FAFBFC', border: '1px solid var(--border-color)' }}>
                        <div onClick={() => toggle(i)} style={{ cursor: 'pointer', color: row.available ? 'var(--success-green)' : 'var(--text-muted)', fontSize: 22 }}>
                            {row.available ? <FiToggleRight /> : <FiToggleLeft />}
                        </div>
                        <div style={{ width: 96, fontWeight: row.available ? 600 : 400, fontSize: 14, color: row.available ? 'var(--text-primary)' : 'var(--text-muted)' }}>{row.day}</div>
                        {row.available ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
                                <input type="time" value={row.startTime} onChange={e => update(i, 'startTime', e.target.value)} className="form-input" style={{ width: 120, padding: '6px 10px', fontSize: 13 }} />
                                <span style={{ color: 'var(--text-muted)' }}>to</span>
                                <input type="time" value={row.endTime} onChange={e => update(i, 'endTime', e.target.value)} className="form-input" style={{ width: 120, padding: '6px 10px', fontSize: 13 }} />
                            </div>
                        ) : (
                            <span style={{ fontSize: 13, color: 'var(--text-muted)', flex: 1 }}>Not available</span>
                        )}
                    </div>
                ))}
            </div>
            {saved && <div className="alert alert-success" style={{ marginTop: 16, fontSize: 13 }}>✅ Availability saved!</div>}
            <button className="btn btn-primary" onClick={handleSave} disabled={loading} style={{ marginTop: 20, width: '100%' }}>Save Schedule</button>
        </div>
    );
};

export default AvailabilityManager;
