import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useState } from 'react';

const Editor = ({ onChange }) => {
    const [title, setTitle] = useState('');

    const editor = useEditor({
        extensions: [StarterKit],   // 只保留基础扩展
        content: '<p>开始创作...</p>',
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML(), title);
        }
    });

    return (
        <div className="border rounded p-4">
            <input
                type="text"
                placeholder="标题（公众号建议不超过22字）"
                className="w-full text-xl font-bold mb-4 p-2 border-b"
                value={title}
                onChange={(e) => {
                    setTitle(e.target.value);
                    onChange(editor?.getHTML(), e.target.value);
                }}
            />
            <EditorContent editor={editor} className="min-h-[400px]" />
        </div>
    );
};

export default Editor;