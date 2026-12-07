import { useEffect, useRef } from "react";

import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import List from "@editorjs/list";
import Quote from "@editorjs/quote";
import Marker from "@editorjs/marker";
import InlineCode from "@editorjs/inline-code";

const Editor = ({ onSave }) => {
  const editorRef = useRef(null);

  useEffect(() => {
    const editor = new EditorJS({
      holder: "editorjs",

      placeholder: "محتوای خود را وارد کنید...",

      tools: {
        header: {
          class: Header,
          inlineToolbar: true,
        },

        list: {
          class: List,
          inlineToolbar: true,
        },

        quote: Quote,

        marker: Marker,

        inlineCode: InlineCode,
      },

      data: {
        blocks: [],
      },
    });

    editorRef.current = editor;

    return () => {
      editor.destroy();
      editorRef.current = null;
    };
  }, []);

  const handleSave = async () => {
    if (!editorRef.current) return;

    const outputData = await editorRef.current.save();

    console.log(outputData);

    onSave?.(outputData);
  };

  return (
    <div>
      <div id="editorjs"></div>

      <button onClick={handleSave}>ذخیره محتوا</button>
    </div>
  );
};

export default Editor;
