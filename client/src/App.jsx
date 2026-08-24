import { useEffect, useState, useRef } from 'react';
import * as Y from 'yjs';
import { HocuspocusProvider } from '@hocuspocus/provider';
import { FileCode, FileJson, FileType, Code2 } from 'lucide-react';
import Editor from './components/Editor';
import Preview from './components/Preview';
import './App.css';

function App() {
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');
  const [js, setJs] = useState('');
  const [provider, setProvider] = useState(null);


  const ydocRef = useRef(new Y.Doc());

  useEffect(() => {

    const urlParams = new URLSearchParams(window.location.search);
    const room = urlParams.get('room') || 'default-room';


    const wsProvider = new HocuspocusProvider({
      url: 'ws://localhost:5005',
      name: room,
      document: ydocRef.current,
    });

    setProvider(wsProvider);

    return () => {
      wsProvider.destroy();
      ydocRef.current.destroy();
    };
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <Code2 size={24} />
          <h1>Real-Time Code Editor</h1>
        </div>
        <div className="status">
          {provider ? (
            <span className="status-indicator online">Connected</span>
          ) : (
            <span className="status-indicator offline">Disconnected</span>
          )}
        </div>
      </header>

      <main className="main-content">
        <div className="editors-pane">
          <Editor
            lang="html"
            title="HTML"
            icon={FileCode}
            ydoc={ydocRef.current}
            provider={provider}
            onChange={setHtml}
          />
          <Editor
            lang="css"
            title="CSS"
            icon={FileType}
            ydoc={ydocRef.current}
            provider={provider}
            onChange={setCss}
          />
          <Editor
            lang="javascript"
            title="JS"
            icon={FileJson}
            ydoc={ydocRef.current}
            provider={provider}
            onChange={setJs}
          />
        </div>

        <div className="preview-pane">
          <div className="preview-header">
            <span>Live Output</span>
          </div>
          <div className="preview-content">
            <Preview html={html} css={css} js={js} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
