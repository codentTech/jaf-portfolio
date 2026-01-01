declare module 'draftjs-to-html' {
  import { RawDraftContentState } from 'draft-js';
  function draftToHtml(content: RawDraftContentState): string;
  export default draftToHtml;
}

declare module 'html-to-draftjs' {
  import { ContentBlock } from 'draft-js';
  interface HtmlToDraftResult {
    contentBlocks: ContentBlock[];
    entityMap: any;
  }
  function htmlToDraft(html: string): HtmlToDraftResult | null;
  export default htmlToDraft;
}

declare module 'react-draft-wysiwyg' {
  import { ComponentType } from 'react';
  import { EditorState } from 'draft-js';
  
  interface EditorProps {
    editorState: EditorState;
    onEditorStateChange: (editorState: EditorState) => void;
    placeholder?: string;
    toolbar?: any;
    wrapperClassName?: string;
    editorClassName?: string;
    toolbarClassName?: string;
    localization?: any;
    readOnly?: boolean;
    toolbarHidden?: boolean;
    stripPastedStyles?: boolean;
  }
  
  export const Editor: ComponentType<EditorProps>;
}


