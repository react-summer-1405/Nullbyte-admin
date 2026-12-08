import DOMPurify from "dompurify";

const html = (value) => ({
  __html: DOMPurify.sanitize(typeof value === "string" ? value : ""),
});

const renderItems = (items = []) =>
  items.map((item, i) => (
    <li key={i}>
      <span
        dangerouslySetInnerHTML={html(
          typeof item === "string" ? item : item?.content ?? item?.text,
        )}
      />
      {item?.items?.length > 0 && <ul>{renderItems(item.items)}</ul>}
    </li>
  ));

const EditorContent = ({ blocks }) =>
  blocks.map((block, i) => {
    const { type, data = {} } = block;
    const key = block.id ?? i;

    switch (type) {
      case "paragraph":
        return <p key={key} dangerouslySetInnerHTML={html(data.text)} />;
      case "header": {
        const Tag = `h${data.level || 3}`;
        return <Tag key={key} dangerouslySetInnerHTML={html(data.text)} />;
      }
      case "list": {
        const List = data.style === "ordered" ? "ol" : "ul";
        return <List key={key}>{renderItems(data.items)}</List>;
      }
      default:
        console.log("بلاک پشتیبانی نشده:", block);
        return null;
    }
  });

export default EditorContent;
