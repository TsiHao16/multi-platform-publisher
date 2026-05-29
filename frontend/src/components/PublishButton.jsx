import { useState } from 'react';
import axios from 'axios';

const PublishButton = ({ title, htmlContent, selectedPlatforms }) => {
    const [publishing, setPublishing] = useState(false);
    const [results, setResults] = useState([]);

    const handlePublish = async (simulate) => {
        console.log('当前选中的平台:', selectedPlatforms);  // 调试：在控制台查看
        if (!selectedPlatforms || selectedPlatforms.length === 0) {
            alert('请至少选择一个平台');
            return;
        }
        setPublishing(true);
        try {
            const res = await axios.post('/api/publish/publish', {
                title,
                contentHtml: htmlContent,
                platforms: selectedPlatforms,
                simulate
            });
            setResults(res.data.results);
            alert(simulate ? '模拟发布完成' : '发布请求已发送');
        } catch (err) {
            console.error('发布失败', err);
            alert('发布失败，请查看控制台');
        } finally {
            setPublishing(false);
        }
    };

    return (
        <div className="mt-4">
            <div className="flex gap-4">
                <button
                    onClick={() => handlePublish(false)}
                    disabled={publishing}
                    className="bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                    {publishing ? '发布中...' : '一键真实发布'}
                </button>
                <button
                    onClick={() => handlePublish(true)}
                    disabled={publishing}
                    className="bg-blue-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                    模拟发布
                </button>
            </div>

            {results.length > 0 && (
                <div className="mt-4 p-3 bg-gray-100 rounded">
                    <h4 className="font-bold">发布结果</h4>
                    {results.map(r => (
                        <div key={r.platform} className="text-sm mt-1">
                            {r.platform}: {r.success ? '✅ 成功' : '❌ 失败'} {r.simulated && '(模拟)'}
                            {r.message && <span className="text-gray-500 ml-2">{r.message}</span>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PublishButton;