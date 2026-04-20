import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const SystemSettings = () => {
    const [eventName, setEventName] = useState('');
    const [rubricsVisible, setRubricsVisible] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await api.get('/settings');
                setEventName(res.data.eventName || '');
                setRubricsVisible(res.data.rubricsVisible ?? true);
            } catch (err) {
                console.error(err);
            }
        };
        fetchSettings();
    }, []);

    const handleSave = async () => {
        setSaving(true);
        try {
            await api.put('/settings', { eventName, rubricsVisible });
            alert('System Settings saved successfully!');
        } catch (err) {
            alert('Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow border border-gray-100 h-full flex flex-col">
            <h2 className="text-xl font-bold text-gray-800 mb-6">System Configuration</h2>
            
            <div className="space-y-6 flex-1">
                <div>
                    <label className="block text-sm font-bold text-gray-500 uppercase mb-2">Event Title</label>
                    <input 
                        type="text" 
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        className="w-full border rounded p-2 focus:ring-2 focus:ring-primary outline-none text-sm"
                        placeholder="e.g. SmartEvent 2026"
                    />
                    <p className="text-xs text-gray-400 mt-1">This changes the core title displayed on public pages like the Rubrics guide.</p>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg border">
                    <input 
                        type="checkbox" 
                        id="rubricsToggle"
                        checked={rubricsVisible}
                        onChange={(e) => setRubricsVisible(e.target.checked)}
                        className="w-5 h-5 text-primary rounded focus:ring-primary"
                    />
                    <label htmlFor="rubricsToggle" className="text-sm font-medium text-gray-700 cursor-pointer">
                        Publish Evaluation Rubrics
                        <p className="text-xs font-normal text-gray-500">If unchecked, the rubrics guide will be hidden from participants.</p>
                    </label>
                </div>
            </div>

            <button 
                onClick={handleSave}
                disabled={saving}
                className="w-full mt-6 bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-lg transition disabled:opacity-50"
            >
                {saving ? 'Applying Policies...' : 'Update Settings'}
            </button>
        </div>
    );
};

export default SystemSettings;
