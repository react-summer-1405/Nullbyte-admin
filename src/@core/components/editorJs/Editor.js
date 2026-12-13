import { useEffect, useRef } from "react";
import EditorJS from "@editorjs/editorjs";

import Header from "@editorjs/header";
import List from "@editorjs/list";
import Paragraph from "@editorjs/paragraph";
import Quote from "@editorjs/quote";
import Delimiter from "@editorjs/delimiter";

const EditorJs = ({ value, onChange }) => {
  const editorInstance = useRef(null);
  const holder = useRef(null);
  const isReady = useRef(false);

  useEffect(() => {
    if (!holder.current) return;

    const editor = new EditorJS({
      holder: holder.current,
      placeholder: "توضیحات کامل دوره را وارد کنید...",
      data: value || { blocks: [] },

      tools: {
        paragraph: Paragraph,
        header: {
          class: Header,
          config: {
            levels: [2, 3, 4],
            defaultLevel: 2,
          },
        },
        list: {
          class: List,
          inlineToolbar: true,
          config: {
            defaultStyle: "unordered",
          },
        },
        quote: Quote,
        delimiter: Delimiter,
      },

      async onReady() {
        await editor.isReady;
        isReady.current = true;
      },

      async onChange(api) {
        const savedData = await api.saver.save();
        onChange?.(savedData);
      },
    });

    editorInstance.current = editor;

    return () => {
      isReady.current = false;

      if (editorInstance.current?.destroy) {
        editorInstance.current.destroy();
        editorInstance.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const updateEditor = async () => {
      if (!editorInstance.current || !isReady.current || !value) {
        return;
      }

      await editorInstance.current.render(value);
    };

    updateEditor();
  }, [value]);

  return (
    <div
      ref={holder}
      className="border rounded p-2"
      style={{
        minHeight: "250px",

        direction: "rtl",
        textAlign: "right",
      }}
    />
  );
};

export default EditorJs;
