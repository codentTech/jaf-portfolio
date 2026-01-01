'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { EditorState, convertToRaw, ContentState } from 'draft-js';
import draftToHtml from 'draftjs-to-html';

const Editor = dynamic(
  () => import('react-draft-wysiwyg').then((mod) => mod.Editor),
  { 
    ssr: false,
    loading: () => <div className="h-[300px] bg-[#1a1a3e] border border-[#2a2a5e] rounded-lg flex items-center justify-center text-[#a0a0d0]">Loading editor...</div>
  }
);

// Dynamically import htmlToDraft only on client side
let htmlToDraft: any = null;
if (typeof window !== 'undefined') {
  require('react-draft-wysiwyg/dist/react-draft-wysiwyg.css');
  htmlToDraft = require('html-to-draftjs').default;
}

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = 'Start typing...',
  className = '',
}: RichTextEditorProps) {
  const [editorState, setEditorState] = useState(EditorState.createEmpty());

  useEffect(() => {
    if (typeof window !== 'undefined' && value) {
      import('html-to-draftjs').then((htmlToDraftModule) => {
        const htmlToDraft = htmlToDraftModule.default;
        try {
          const contentBlock = htmlToDraft(value);
          if (contentBlock && contentBlock.contentBlocks) {
            const contentState = ContentState.createFromBlockArray(contentBlock.contentBlocks);
            const newEditorState = EditorState.createWithContent(contentState);
            setEditorState(newEditorState);
          }
        } catch (error) {
          console.error('Error parsing HTML content:', error);
          setEditorState(EditorState.createEmpty());
        }
      }).catch(() => {
        setEditorState(EditorState.createEmpty());
      });
    } else {
      setEditorState(EditorState.createEmpty());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const onEditorStateChange = (newEditorState: EditorState) => {
    setEditorState(newEditorState);
    const rawContentState = convertToRaw(newEditorState.getCurrentContent());
    const htmlContent = draftToHtml(rawContentState);
    onChange(htmlContent);
  };

  return (
    <div className={`rich-text-editor ${className}`}>
      <style jsx global>{`
        .rich-text-editor .rdw-editor-wrapper {
          background: #111111;
          border: 1px solid #1a1a1a;
          border-radius: 0.5rem;
        }
        .rich-text-editor .rdw-editor-toolbar {
          background: #0a0a0a;
          border-bottom: 1px solid #1a1a1a;
          border-radius: 0.5rem 0.5rem 0 0;
          padding: 8px;
        }
        .rich-text-editor .rdw-editor-main {
          background: #111111;
          padding: 12px;
          min-height: 300px;
          color: #e5e5e5;
          border-radius: 0 0 0.5rem 0.5rem;
        }
        .rich-text-editor .rdw-editor-main .DraftEditor-root {
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-editor-main .public-DraftEditorPlaceholder-root {
          color: #a0a0a0;
        }
        .rich-text-editor .rdw-option-wrapper {
          border: 1px solid transparent;
          padding: 5px;
          min-width: 25px;
          height: 25px;
          border-radius: 2px;
          margin: 0 1px;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          background: transparent;
        }
        .rich-text-editor .rdw-option-wrapper:hover {
          box-shadow: 1px 1px 0px #1a1a1a;
          background: #1a1a1a;
        }
        .rich-text-editor .rdw-option-active {
          background: #1a1a1a;
          box-shadow: 1px 1px 0px #1a1a1a;
        }
        .rich-text-editor .rdw-dropdown-wrapper {
          height: 30px;
          border-radius: 2px;
          border: 1px solid #1a1a1a;
          background: #111111;
        }
        .rich-text-editor .rdw-dropdown-wrapper:hover {
          box-shadow: 1px 1px 0px #1a1a1a;
          background: #1a1a1a;
        }
        .rich-text-editor .rdw-dropdown-wrapper .rdw-dropdown-selectedtext {
          color: #a0a0a0;
        }
        .rich-text-editor .rdw-dropdown-wrapper .rdw-dropdown-carettoopen {
          border-top-color: #a0a0a0;
        }
        .rich-text-editor .rdw-dropdown-wrapper .rdw-dropdown-carettoclose {
          border-bottom-color: #a0a0a0;
        }
        .rich-text-editor .rdw-dropdown-optionwrapper {
          background: #111111;
          border: 1px solid #1a1a1a;
        }
        .rich-text-editor .rdw-dropdown-optionwrapper:hover {
          background: #1a1a1a;
        }
        .rich-text-editor .rdw-dropdown-optionwrapper .rdw-dropdown-option {
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-dropdown-optionwrapper .rdw-dropdown-option:hover {
          background: #1a1a1a;
        }
        .rich-text-editor .rdw-option-wrapper img {
          filter: brightness(0) invert(0.6);
        }
        .rich-text-editor .rdw-option-active img {
          filter: brightness(0) invert(0.4);
        }
        .rich-text-editor .rdw-option-wrapper:hover img {
          filter: brightness(0) invert(0.4);
        }
        .rich-text-editor .rdw-link-modal {
          background: #111111;
          border: 1px solid #1a1a1a;
        }
        .rich-text-editor .rdw-link-modal-label {
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-link-modal-input {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-link-modal-btn {
          background: #10b981;
          color: white;
        }
        .rich-text-editor .rdw-link-modal-btn:hover {
          background: #059669;
        }
        .rich-text-editor .rdw-embedded-modal {
          background: #111111;
          border: 1px solid #1a1a1a;
        }
        .rich-text-editor .rdw-embedded-modal-label {
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-embedded-modal-input {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-embedded-modal-btn {
          background: #10b981;
          color: white;
        }
        .rich-text-editor .rdw-embedded-modal-btn:hover {
          background: #059669;
        }
        .rich-text-editor .rdw-image-modal {
          background: #111111;
          border: 1px solid #1a1a1a;
        }
        .rich-text-editor .rdw-image-modal-label {
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-image-modal-input {
          background: #0a0a0a;
          border: 1px solid #1a1a1a;
          color: #e5e5e5;
        }
        .rich-text-editor .rdw-image-modal-btn {
          background: #10b981;
          color: white;
        }
        .rich-text-editor .rdw-image-modal-btn:hover {
          background: #059669;
        }
        .rich-text-editor .rdw-emoji-modal {
          background: #111111;
          border: 1px solid #1a1a1a;
        }
        .rich-text-editor .rdw-colorpicker-modal {
          background: #111111;
          border: 1px solid #1a1a1a;
        }
      `}</style>
      <Editor
        editorState={editorState}
        onEditorStateChange={onEditorStateChange}
        placeholder={placeholder}
        toolbar={{
          options: [
            'inline',
            'blockType',
            'fontSize',
            'fontFamily',
            'list',
            'textAlign',
            'colorPicker',
            'link',
            'embedded',
            'emoji',
            'image',
            'remove',
            'history',
          ],
          inline: {
            inDropdown: false,
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
            options: ['bold', 'italic', 'underline', 'strikethrough', 'monospace'],
          },
          blockType: {
            inDropdown: true,
            options: ['Normal', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'Blockquote', 'Code'],
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
          },
          fontSize: {
            options: [8, 9, 10, 11, 12, 14, 16, 18, 24, 30, 36, 48, 60, 72, 96],
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
          },
          fontFamily: {
            options: ['Arial', 'Georgia', 'Impact', 'Tahoma', 'Times New Roman', 'Verdana'],
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
          },
          list: {
            inDropdown: false,
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
            options: ['unordered', 'ordered', 'indent', 'outdent'],
          },
          textAlign: {
            inDropdown: false,
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
            options: ['left', 'center', 'right', 'justify'],
          },
          colorPicker: {
            className: undefined,
            component: undefined,
            popupClassName: undefined,
            colors: [
              'rgb(97,189,109)',
              'rgb(26,188,156)',
              'rgb(84,172,210)',
              'rgb(44,130,201)',
              'rgb(147,101,184)',
              'rgb(71,85,119)',
              'rgb(204,204,204)',
              'rgb(65,168,95)',
              'rgb(0,168,133)',
              'rgb(61,142,185)',
              'rgb(41,105,176)',
              'rgb(85,57,130)',
              'rgb(40,50,78)',
              'rgb(0,0,0)',
              'rgb(247,218,100)',
              'rgb(251,160,38)',
              'rgb(235,107,86)',
              'rgb(226,80,65)',
              'rgb(163,143,132)',
              'rgb(239,239,239)',
              'rgb(255,255,255)',
              'rgb(250,197,28)',
              'rgb(243,121,52)',
              'rgb(209,72,65)',
              'rgb(184,49,47)',
              'rgb(124,112,107)',
              'rgb(209,213,216)',
            ],
          },
          link: {
            inDropdown: false,
            className: undefined,
            component: undefined,
            popupClassName: undefined,
            dropdownClassName: undefined,
            options: ['link', 'unlink'],
          },
          emoji: {
            className: undefined,
            component: undefined,
            popupClassName: undefined,
            emojis: [
              '😀',
              '😁',
              '😂',
              '😃',
              '😉',
              '😋',
              '😎',
              '😍',
              '😗',
              '🤗',
              '🤔',
              '😣',
              '😫',
              '😴',
              '😌',
              '🤓',
              '😛',
              '😜',
              '😠',
              '😇',
              '😷',
              '😈',
              '👻',
              '😺',
              '😸',
              '😹',
              '😻',
              '😼',
              '😽',
              '🙀',
              '🙏',
            ],
          },
          embedded: {
            className: undefined,
            component: undefined,
            popupClassName: undefined,
            embedCallback: undefined,
            defaultSize: {
              height: 'auto',
              width: 'auto',
            },
          },
          image: {
            className: undefined,
            component: undefined,
            popupClassName: undefined,
            urlEnabled: true,
            uploadEnabled: false,
            alignmentEnabled: true,
            uploadCallback: undefined,
            previewImage: false,
            inputAccept: 'image/gif,image/jpeg,image/jpg,image/png,image/svg',
            alt: { present: false, mandatory: false },
            defaultSize: {
              height: 'auto',
              width: 'auto',
            },
          },
          remove: { className: undefined, component: undefined },
          history: {
            inDropdown: false,
            className: undefined,
            component: undefined,
            dropdownClassName: undefined,
            options: ['undo', 'redo'],
          },
        }}
      />
    </div>
  );
}
