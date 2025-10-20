import React, { useState, useEffect } from 'react';
import { PageWrapper } from './PageWrapper';

interface UserInfo {
    name: string;
    email: string;
    note: string;
}

export const AboutPage: React.FC = () => {
    const USER_INFO_KEY = 'prompt_vision_user_info_guest';

    const [userInfo, setUserInfo] = useState<UserInfo>({ name: '', email: '', note: '' });
    const [savedInfo, setSavedInfo] = useState<UserInfo | null>(null);
    const [isEditing, setIsEditing] = useState(true);

    useEffect(() => {
        try {
            const storedInfo = localStorage.getItem(USER_INFO_KEY);
            if (storedInfo) {
                const parsedInfo = JSON.parse(storedInfo);
                setSavedInfo(parsedInfo);
                setUserInfo(parsedInfo);
                setIsEditing(false);
            }
        } catch (error) {
            console.error("Failed to load user info:", error);
        }
    }, [USER_INFO_KEY]);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        localStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo));
        setSavedInfo(userInfo);
        setIsEditing(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setUserInfo(prev => ({ ...prev, [name]: value }));
    };
    
    const inputClasses = "w-full bg-bg-primary/50 border border-border-color rounded-lg px-3 py-2 text-white placeholder-text-secondary focus:ring-2 focus:ring-accent-primary focus:border-accent-primary outline-none transition";

    return (
        <PageWrapper title="From Vision to Vector">
            <div className="text-center text-text-secondary mb-8 prose prose-invert max-w-none">
                <p className="text-lg">Prompt Vision was created by a passionate product developer who believes in the power of AI to augment human creativity.</p>
                <p>This tool is a love letter to artists, writers, and creators, designed to streamline the often-iterative process of prompt engineering. Built with React, TypeScript, and the powerful Google Gemini API.</p>
            </div>
            
            <div className="mt-8 border-t border-border-color pt-8">
                <h3 className="text-xl font-bold text-white text-center mb-4">Leave a Note</h3>
                {isEditing || !savedInfo ? (
                    <form onSubmit={handleSave} className="max-w-md mx-auto space-y-4">
                        <p className="text-sm text-center text-text-secondary">Have feedback or a feature request? Save your info locally in this browser. (This is just for fun and helps me know who you are!)</p>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-indigo-300 mb-1">Name</label>
                            <input type="text" name="name" id="name" value={userInfo.name} onChange={handleInputChange} className={inputClasses} required />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-indigo-300 mb-1">Email</label>
                            <input type="email" name="email" id="email" value={userInfo.email} onChange={handleInputChange} className={inputClasses} required />
                        </div>
                        <div>
                            <label htmlFor="note" className="block text-sm font-medium text-indigo-300 mb-1">Note for the developer</label>
                            <textarea name="note" id="note" rows={3} value={userInfo.note} onChange={handleInputChange} placeholder="I love this tool! Maybe add..." className={`${inputClasses} resize-none`} />
                        </div>
                        <button type="submit" className="w-full bg-accent-primary hover:bg-accent-primary/90 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                            Save Info
                        </button>
                    </form>
                ) : (
                    <div className="max-w-md mx-auto bg-bg-primary/50 p-6 rounded-lg border border-border-color text-center">
                        <h4 className="text-2xl font-bold text-white">{savedInfo.name}</h4>
                        <p className="text-indigo-300">{savedInfo.email}</p>
                        {savedInfo.note && <p className="mt-4 text-text-secondary italic">"{savedInfo.note}"</p>}
                        <button onClick={() => setIsEditing(true)} className="mt-6 text-sm text-text-secondary hover:text-white transition-colors">Edit Info</button>
                    </div>
                )}
            </div>
        </PageWrapper>
    );
};