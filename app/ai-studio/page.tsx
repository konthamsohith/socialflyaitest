'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import AIStudioToolbar from '@/components/ai-studio/AIStudioToolbar';
import AIStudioImageGenerator from '@/components/ai-studio/AIStudioImageGenerator';
import AIStudioContentArea from '@/components/ai-studio/AIStudioContentArea';
import SocialPostPreviewModal from '@/components/modals/SocialPostPreviewModal';

export default function AIStudioPage() {
    const [draftName, setDraftName] = useState('');
    const [selectedPlatform, setSelectedPlatform] = useState('Instagram');
    const [isPreviewOpen, setIsPreviewOpen] = useState(false);

    return (
        <DashboardLayout title="AI Studio">
            <div className="flex flex-col h-[calc(100vh-64px)] bg-white overflow-hidden">

                {/* Top Toolbar */}
                <AIStudioToolbar
                    draftName={draftName}
                    onDraftNameChange={setDraftName}
                    selectedPlatform={selectedPlatform}
                    onPlatformChange={setSelectedPlatform}
                    onPreview={() => setIsPreviewOpen(true)}
                />

                <div className="flex-1 flex overflow-hidden bg-[#F9FAFB] gap-6 p-6">
                    
                    {/* LEFT COLUMN - IMAGE GENERATOR */}
                    <div className="w-[400px] flex flex-col bg-[#F9FAFB] relative transition-all duration-300 rounded-xl flex-shrink-0">
                        <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar">
                           <AIStudioImageGenerator 
                                onGenerateImage={() => console.log('Generate Image')}
                                onUpload={() => console.log('Upload Image')}
                           />
                        </div>

                        {/* Bottom Action Button - Floating */}
                         <div className="absolute bottom-0 left-0 right-0 pt-4 bg-[#F9FAFB]">
                            <button className="w-full py-3.5 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0be27d]/20 hover:shadow-[#0be27d]/30">
                                <img src="/assets/dashboard_icons/generate.svg" alt="" className="w-5 h-5 brightness-0 invert" />
                                Generate Content
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - SOCIAL POST CONTENT */}
                    <div className="flex-1 overflow-y-auto relative">
                         {/* Left aligned content container */}
                        <div className="w-full h-full">
                            <AIStudioContentArea 
                                onRegenerate={() => console.log('Regenerate Text')}
                                onCopyHashtags={() => console.log('Copy Hashtags')}
                                onAddHashtags={() => console.log('Add Hashtags')}
                            />
                        </div>
                    </div>

                </div>
            </div>
            
            <SocialPostPreviewModal 
                isOpen={isPreviewOpen} 
                onClose={() => setIsPreviewOpen(false)} 
            />
        </DashboardLayout>
    );
}
