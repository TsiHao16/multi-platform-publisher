import { useState, useEffect } from 'react';
import axios from 'axios';

const platforms = [
    { id: 'wechat', name: '公众号', icon: '📱' },
    { id: 'zhihu', name: '知乎', icon: '❓' },
    { id: 'bilibili', name: 'B站', icon: '📺' },
    { id: 'xiaohongshu', name: '小红书', icon: '📕' }
];

const PreviewPanel = ({ title, htmlContent, onPlatformSelect }) => {
    const [selectedPlatforms, setSelectedPlatforms] = useState([]);
    const [previews, setPreviews] = useState({});
    const [loading, setLoading] = useState(false);

    // 当内部选中状态变化时，通知父组件
    useEffect(() => {
        if (onPlatformSelect) {
            onPlatformSelect(selectedPlatforms);
        }
    }, [selectedPlatforms, onPlatformSelect]);

    // 当标题、内容或选中平台变化时，请求预览
    useEffect(() => {
        if (title && htmlContent && selectedPlatforms.length > 0) {
            const fetchPreviews = async () => {
                setLoading(true);
                try {
                    const res = await axios.post('/api/publish/preview', {
                        title,
                        contentHtml: htmlContent,
                        platforms: selectedPlatforms
                    });
                    const previewMap = {};
                    res.data.data.forEach(item => {
                        previewMap[item.platform] = item;
                    });
                    setPreviews(previewMap);
                } catch (err) {
                    console.error('预览失败', err);
                } finally {
                    setLoading(false);
                }
            };
            fetchPreviews();
        } else {
            // 如果没有选中平台，清空预览
            setPreviews({});
        }
    }, [title, htmlContent, selectedPlatforms]);

    const togglePlatform = (id) => {
        setSelectedPlatforms(prev =>
            prev.includes(id) ? prev.filter(p => p !== id) : [...prev, id]
        );
    };

    return (
        <div className="bg-gray-50 p-4 rounded">
            <h3 className="font-bold mb-2">选择发布平台</h3>
            <div className="flex gap-3 mb-4 flex-wrap">
                {platforms.map(p => (
                    <button
                        key={p.id}
                        onClick={() => togglePlatform(p.id)}
                        className={`px-3 py-1 rounded ${selectedPlatforms.includes(p.id) ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                    >
                        {p.icon} {p.name}
                    </button>
                ))}
            </div>

            {loading && <div>正在适配格式...</div>}

            {selectedPlatforms.map(pid => {
                const platformInfo = platforms.find(p => p.id === pid);
                return (
                    <div key={pid} className="mt-4 border-t pt-3">
                        <h4 className="font-semibold">{platformInfo ? platformInfo.name : pid} 预览</h4>
                        {previews[pid] && (
                            <div className="bg-white p-3 rounded shadow-sm mt-1">
                                <div className="font-bold">{previews[pid].title}</div>
                                <div dangerouslySetInnerHTML={{ __html: previews[pid].body }} />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default PreviewPanel;