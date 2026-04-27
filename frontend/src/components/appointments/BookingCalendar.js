import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiClock } from 'react-icons/fi';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

const BookingCalendar = ({ onSelect, bookedSlots = [], availableDays = [1, 2, 3, 4, 6] }) => {
    const today = new Date();
    const [viewDate, setViewDate] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState('');

    const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
    const firstWeekday = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();

    const isBooked = (dateStr, time) => bookedSlots.some(s => s.date === dateStr && s.time === time);
    const isPastDate = (d) => new Date(viewDate.getFullYear(), viewDate.getMonth(), d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const handleConfirm = () => {
        if (!selectedDate || !selectedTime) return;
        onSelect({ date: selectedDate, time: selectedTime });
        setSelectedTime('');
    };

    const formatHeader = () => viewDate.toLocaleDateString('en-ET', { month: 'long', year: 'numeric' });

    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>📅 Select Appointment Date & Time</h3>
            {/* Month navigation */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                <button className="btn btn-outline" style={{ padding: '6px 10px' }} onClick={() => setViewDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1))}><FiChevronLeft /></button>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{formatHeader()}</span>
                <button className="btn btn-outline" style={{ padding: '6px 10px' }} onClick={() => setViewDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1))}><FiChevronRight /></button>
            </div>

            {/* Day headers */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8 }}>
                {DAYS.map(d => <div key={d} style={{ textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', padding: '4px 0' }}>{d}</div>)}
            </div>

            {/* Date cells */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
                {Array(firstWeekday).fill(null).map((_, i) => <div key={`e${i}`} />)}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
                    const d = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
                    const dateStr = d.toISOString().split('T')[0];
                    const isAvailable = availableDays.includes(d.getDay()) && !isPastDate(day);
                    const isSelected = selectedDate === dateStr;
                    return (
                        <button key={day} onClick={() => isAvailable && setSelectedDate(dateStr)}
                            style={{
                                padding: '8px 0', borderRadius: 8, border: 'none', cursor: isAvailable ? 'pointer' : 'not-allowed', fontSize: 14, fontWeight: isSelected ? 700 : 400,
                                background: isSelected ? 'var(--primary-blue)' : 'transparent',
                                color: isSelected ? '#fff' : isAvailable ? 'var(--text-primary)' : 'var(--border-color)',
                                transition: 'all 0.15s'
                            }}>
                            {day}
                        </button>
                    );
                })}
            </div>

            {/* Time slots */}
            {selectedDate && (
                <div style={{ marginTop: 20 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 14, marginBottom: 12 }}>
                        <FiClock /> Available Times for {selectedDate}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                        {TIME_SLOTS.map(t => {
                            const booked = isBooked(selectedDate, t);
                            return (
                                <button key={t} disabled={booked} onClick={() => setSelectedTime(t)}
                                    style={{
                                        padding: '8px', borderRadius: 8, border: `1px solid ${selectedTime === t ? 'var(--primary-blue)' : 'var(--border-color)'}`,
                                        background: selectedTime === t ? 'var(--primary-blue)' : booked ? '#f3f3f3' : '#fff',
                                        color: selectedTime === t ? '#fff' : booked ? 'var(--text-muted)' : 'var(--text-primary)',
                                        fontSize: 13, cursor: booked ? 'not-allowed' : 'pointer', textDecoration: booked ? 'line-through' : 'none'
                                    }}>
                                    {t}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {selectedDate && selectedTime && (
                <button className="btn btn-primary" onClick={handleConfirm} style={{ width: '100%', marginTop: 20 }}>
                    Confirm: {selectedDate} at {selectedTime}
                </button>
            )}
        </div>
    );
};

export default BookingCalendar;
