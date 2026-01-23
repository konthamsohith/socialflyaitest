'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AIStudioToolbar from '@/components/ai-studio/AIStudioToolbar';
import AIStudioControls from '@/components/ai-studio/AIStudioControls';
import AIStudioContentArea from '@/components/ai-studio/AIStudioContentArea';
import AIStudioQualityCheck from '@/components/ai-studio/AIStudioQualityCheck';

export default function AIStudioPage() {
    const [activeTab, setActiveTab] = useState('Caption');
    const [draftName, setDraftName] = useState('');
    const [topic, setTopic] = useState('');
    const [tone, setTone] = useState('Professional');
    const [selectedPlatform, setSelectedPlatform] = useState('Instagram');

    const handleSaveDraft = () => {
        // TODO: Implement save draft logic
        console.log('Saving draft:', draftName);
    };

    const handleSendToCalendar = () => {
        // TODO: Implement send to calendar logic
        console.log('Sending to calendar');
    };

    const handleGenerate = () => {
        // TODO: Implement AI generation logic
        console.log('Generating content');
    };

    const handleCopy = () => {
        // TODO: Implement copy to clipboard logic
        console.log('Copied to clipboard');
    };

    const handleRefresh = () => {
        // TODO: Implement refresh logic
        console.log('Refreshing content');
    };

    return (
        <DashboardLayout title="AI Studio">
            <div className="flex flex-col h-[calc(100vh-64px)] bg-white overflow-hidden">

                {/* Top Toolbar */}
                <AIStudioToolbar
                    draftName={draftName}
                    onDraftNameChange={setDraftName}
                    selectedPlatform={selectedPlatform}
                    onPlatformChange={setSelectedPlatform}
                    onSaveDraft={handleSaveDraft}
                    onSendToCalendar={handleSendToCalendar}
                />

                <div className="flex-1 flex overflow-y-auto bg-[#F9FAFB] p-6 pr-0 gap-6 hide-scrollbar">

                    {/* LEFT COLUMN - MAIN CONTENT */}
                    <div className="flex-1 flex flex-col">
                        {/* Input Controls */}
                        <AIStudioControls
                            topic={topic}
                            tone={tone}
                            onTopicChange={setTopic}
                            onToneChange={setTone}
                            onGenerate={handleGenerate}
                        />

                        {/* Content Tabs & Output */}
                        <AIStudioContentArea
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                            onCopy={handleCopy}
                            onRefresh={handleRefresh}
                        />
                    </div>

                    {/* RIGHT COLUMN - QUALITY CHECK SIDEBAR */}
                    <AIStudioQualityCheck
                        score={94}
                        maxScore={100}
                        scoreLabel="Grammar & Tone"
                        scoreMessage='Matches your "Professional" brand voice perfectly.'
                    />

                </div>
            </div>
        </DashboardLayout>
    );
}
