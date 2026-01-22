'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePostModal() {
  const router = useRouter();
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['instagram']);
  const [postContent, setPostContent] = useState('');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: 'photo_camera', color: 'from-pink-500 to-purple-600' },
    { id: 'linkedin', name: 'LinkedIn', icon: 'business', color: 'from-blue-600 to-blue-700' },
    { id: 'twitter', name: 'X (Twitter)', icon: 'tag', color: 'from-slate-700 to-slate-900' },
    { id: 'facebook', name: 'Facebook', icon: 'facebook', color: 'from-blue-500 to-blue-600' },
  ];

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId)
        ? prev.filter((id) => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleClose = () => {
    router.back();
  };

  const handleSubmit = () => {
    // Handle post creation
    console.log({ selectedPlatforms, postContent, scheduledDate, scheduledTime });
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Create Post</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <span className="material-icons text-slate-600">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {/* Platform Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Select Platforms
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {platforms.map((platform) => (
                <button
                  key={platform.id}
                  onClick={() => togglePlatform(platform.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedPlatforms.includes(platform.id)
                      ? 'border-primary bg-primary/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-br ${platform.color} flex items-center justify-center`}>
                    <span className="material-icons text-white text-xl">{platform.icon}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-900 text-center">
                    {platform.name}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Media Upload */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Add Media
            </label>
            <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-primary hover:bg-primary/5 transition-all cursor-pointer">
              <span className="material-icons text-slate-400 text-5xl mb-3">cloud_upload</span>
              <p className="text-sm font-medium text-slate-900 mb-1">
                Drag and drop your images or videos
              </p>
              <p className="text-xs text-slate-500">or click to browse</p>
            </div>
          </div>

          {/* Content Editor */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Post Content
            </label>
            <textarea
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full h-32 p-4 border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-slate-500">{postContent.length}/2200</span>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-primary to-emerald-600 text-white text-sm font-medium rounded-lg hover:shadow-md transition-all">
                <span className="material-icons text-sm">auto_awesome</span>
                Generate with AI
              </button>
            </div>
          </div>

          {/* Scheduling */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Schedule Post (Optional)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-600 mb-2">Date</label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-600 mb-2">Time</label>
                <input
                  type="time"
                  value={scheduledTime}
                  onChange={(e) => setScheduledTime(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                />
              </div>
            </div>
          </div>

          {/* Hashtag Suggestions */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Suggested Hashtags
            </label>
            <div className="flex flex-wrap gap-2">
              {['#SocialMedia', '#Marketing', '#ContentCreation', '#DigitalMarketing', '#AI'].map((tag) => (
                <button
                  key={tag}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full hover:bg-blue-100 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 bg-slate-50">
          <button
            onClick={handleClose}
            className="px-6 py-2.5 border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-white transition-colors"
          >
            Cancel
          </button>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 border border-slate-200 text-slate-700 font-medium rounded-lg hover:bg-white transition-colors">
              Save Draft
            </button>
            <button
              onClick={handleSubmit}
              className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors"
            >
              {scheduledDate ? 'Schedule Post' : 'Publish Now'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
