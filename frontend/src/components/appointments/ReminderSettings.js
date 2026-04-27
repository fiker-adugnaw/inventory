import React, { useState } from 'react';
import { FiBell, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const ReminderSettings = ({ onSave, initialSettings = {} }) => {
    const [settings, setSettings] = useState({
        emailReminder: initialSettings.emailReminder ?? true,
        smsReminder: initialSettings.smsReminder ?? true,
        reminderHours: initialSettings.reminderHours ?? 24,
        dayOfReminder: initialSettings.dayOfReminder ?? 1,
        ...initialSettings
    });
    const [saved, setSaved] = useState(false);

    const toggle = (key) => setSettings(p => ({ ...p, [key]: !p[key] }));

    const handleSave = async () => {
        await onSave?.(settings);
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    const Toggle = ({ label, settingKey }) => (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: 14, color: 'var(--text-primary)' }}>{label}</span>
            <div onClick={() => toggle(settingKey)} style={{ cursor: 'pointer', color: settings[settingKey] ? 'var(--primary-blue)' : 'var(--text-muted)', fontSize: 24 }}>
                {settings[settingKey] ? <FiToggleRight /> : <FiToggleLeft />}
            </div>
        </div>
    );

    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}><FiBell />Reminder Settings</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 16 }}>Configure how you receive appointment reminders.</p>

            <Toggle label="Email Reminders" settingKey="emailReminder" />
            <Toggle label="SMS Reminders" settingKey="smsReminder" />

            <div style={{ padding: '14px 0', borderBottom: '1px solid var(--border-color)' }}>
                <label className="form-label">Remind me before:</label>
                <select className="form-input" value={settings.reminderHours} onChange={e => setSettings(p => ({ ...p, reminderHours: Number(e.target.value) }))}
                    style={{ width: 'auto', marginTop: 6, padding: '8px 12px' }}>
                    <option value={1}>1 hour before</option>
                    <option value={2}>2 hours before</option>
                    <option value={24}>1 day before</option>
                    <option value={48}>2 days before</option>
                </select>
            </div>

            {saved && <div className="alert alert-success" style={{ marginTop: 16, fontSize: 13 }}>✅ Settings saved successfully!</div>}
            <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: 20, width: '100%' }}>Save Preferences</button>
        </div>
    );
};

export default ReminderSettings;
