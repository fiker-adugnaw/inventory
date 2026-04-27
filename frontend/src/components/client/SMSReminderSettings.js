import React, { useState } from 'react';
import clientService from '../../services/clientService';
import { FiSmartphone, FiCheck, FiAlertTriangle } from 'react-icons/fi';

const SMSReminderSettings = ({ userSettings }) => {
    const [enabled, setEnabled] = useState(userSettings?.smsEnabled || false);
    const [phone, setPhone] = useState(userSettings?.smsPhone || '+251');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSave = async () => {
        setLoading(true);
        setSuccess(false);
        try {
            await clientService.updateSMSSettings({
                smsEnabled: enabled,
                smsPhone: phone
            });
            setSuccess(true);
            setTimeout(() => setSuccess(false), 3000);
        } catch (err) {
            alert(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card p-6 border-neon-cyan/20">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-2 text-neon-cyan">
                    <FiSmartphone className="animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-widest">SMS Uplink</span>
                </div>
                <button 
                    onClick={() => setEnabled(!enabled)}
                    className={`w-12 h-6 rounded-full relative transition-all duration-300 ${enabled ? 'bg-neon-cyan shadow-neon-cyan shadow-lg' : 'bg-gray-800'}`}
                >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${enabled ? 'right-1' : 'left-1'}`}></div>
                </button>
            </div>

            <div className="space-y-5">
                <div>
                    <label className="text-[9px] font-black text-gray-600 uppercase tracking-widest block mb-2.5 ml-2">Verified Comm Link</label>
                    <input 
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+251..."
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-xs text-white focus:outline-none focus:border-neon-cyan transition-all font-mono shadow-inner"
                    />
                </div>

                {!phone.startsWith('+251') && (
                    <div className="flex items-center space-x-2 text-neon-red text-[9px] font-black uppercase ml-2 tracking-tighter">
                        <FiAlertTriangle />
                        <span>Protocol Violation: Must start with +251</span>
                    </div>
                )}

                <button 
                    onClick={handleSave}
                    disabled={loading || (enabled && !phone.startsWith('+251'))}
                    className="w-full py-4 bg-white/5 hover:bg-neon-cyan hover:text-black text-white border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-neon-cyan/20"
                >
                    {loading ? <span className="animate-pulse">Processing...</span> : success ? (
                        <span className="text-neon-cyan flex items-center space-x-2">
                            <FiCheck />
                            <span>Link Synchronized</span>
                        </span>
                    ) : (
                        <span>Update Comm Protocol</span>
                    )}
                </button>
            </div>
        </div>
    );
};

export default SMSReminderSettings;
