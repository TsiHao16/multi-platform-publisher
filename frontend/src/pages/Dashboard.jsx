import { useState } from 'react';
import Editor from '../components/Editor';
import PreviewPanel from '../components/PreviewPanel';
import PublishButton from '../components/PublishButton';

function Dashboard() {
    const [title, setTitle] = useState('');
    const [html, setHtml] = useState('');
    const [selectedPlatforms, setSelectedPlatforms] = useState([]);

    const handleEditorChange = (newHtml, newTitle) => {
        setHtml(newHtml);
        setTitle(newTitle);
    };

    console.log('Dashboard selectedPlatforms:', selectedPlatforms); // 调试

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">多平台内容发布工具</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                    <Editor onChange={handleEditorChange} />
                </div>
                <div>
                    <PreviewPanel
                        title={title}
                        htmlContent={html}
                        onPlatformSelect={setSelectedPlatforms}
                    />
                    <PublishButton
                        title={title}
                        htmlContent={html}
                        selectedPlatforms={selectedPlatforms}
                    />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;