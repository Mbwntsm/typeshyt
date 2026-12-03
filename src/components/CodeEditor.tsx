import Editor from '@monaco-editor/react';

interface CodeEditorProps {
  children: string;
  language?: string;
}

function CodeEditor({
  children,
  language = 'c'
}: CodeEditorProps) {
  return (
    <Editor
      height="400px"
      language={language}
      theme="vs-dark"
      value={children}
      options={{
        readOnly: false,
        minimap: { enabled: false },
        fontSize: 14,
        automaticLayout: true,
        wordWrap: 'off'
      }}
    />
  );
}

export default CodeEditor;
