import React, { useEffect, useState, useMemo } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { yCollab } from 'y-codemirror.next';
import * as Y from 'yjs';

const getLangExtension = (lang) => {
  switch (lang) {
    case 'html': return html();
    case 'css': return css();
    case 'javascript': return javascript();
    default: return javascript();
  }
};

const BASIC_SETUP = {
  lineNumbers: true,
  foldGutter: false,
  dropCursor: false,
  allowMultipleSelections: false,
  indentOnInput: false,
};

function Editor({ lang, title, icon: Icon, ydoc, provider, onChange }) {
  const [ytext, setYtext] = useState(null);

  useEffect(() => {
    if (!ydoc || !provider) return;
    const text = ydoc.getText(lang);
    setYtext(text);

    onChange(text.toString());

    const observer = () => {
      onChange(text.toString());
    };

    text.observe(observer);

    return () => {
      text.unobserve(observer);
    };
  }, [ydoc, provider, lang, onChange]);

  const extensions = useMemo(() => {
    if (!ytext || !provider) return [];


    const undoManager = new Y.UndoManager(ytext);

    return [
      getLangExtension(lang),
      yCollab(ytext, provider.awareness, { undoManager })
    ];
  }, [ytext, provider, lang]);

  return (
    <div className="editor-container">
      <div className="editor-header">
        {Icon && <Icon size={16} />}
        <span>{title}</span>
      </div>
      <div className="editor-content">
        {ytext && (
          <CodeMirror
            theme="light"
            extensions={extensions}
            basicSetup={BASIC_SETUP}
          />
        )}
      </div>
    </div>
  );
}
export default React.memo(Editor);
