
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap";
import { useSkin } from "@hooks/useSkin";

const NewsContent = ({ describe }) => {
  const { skin } = useSkin();
  const isDark = skin === "dark";

  let blocks = [];

  try {
    const content = JSON.parse(describe || "{}");
    blocks = content.blocks || [];
  } catch {
    blocks = [];
  }

  const cardStyle = {
    backgroundColor: isDark ? "#283046" : "#fff",
    color: isDark ? "#d0d2d6" : "#6e6b7b",
  };

  const textStyle = {
    lineHeight: "2",
    textAlign: "justify",
    color: isDark ? "#d0d2d6" : "#6e6b7b",
  };

  const renderBlock = (block, index) => {
    if (block.type === "paragraph") {
      return (
        <p
          key={block.id || index}
          className="mb-2"
          style={textStyle}
        >
          {block.data?.text}
        </p>
      );
    }

    if (block.type === "header") {
      const level = Math.min(
        Math.max(block.data?.level || 3, 2),
        6
      );

      const Heading = `h${level}`;

      return (
        <Heading
          key={block.id || index}
          className="mb-3"
          style={{
            color: isDark ? "#d0d2d6" : "#5e5873",
          }}
        >
          {block.data?.text}
        </Heading>
      );
    }

    if (block.type === "list") {
      const ListTag =
        block.data?.style === "ordered" ? "ol" : "ul";

      return (
        <ListTag
          key={block.id || index}
          className="mb-3"
          style={textStyle}
        >
          {block.data?.items?.map((item, itemIndex) => (
            <li
              key={itemIndex}
              className="mb-1"
              style={{
                backgroundColor: isDark ? "#283046" : "#fff",
                color: isDark ? "#d0d2d6" : "#6e6b7b",
              }}
            >
              {typeof item === "string"
                ? item
                : item.content}
            </li>
          ))}
        </ListTag>
      );
    }

    return null;
  };

  return (
    <Card style={cardStyle}>
      <CardHeader style={cardStyle}>
        <CardTitle
          tag="h4"
          style={{
            color: isDark ? "#d0d2d6" : "#5e5873",
          }}
        >
          محتوای مقاله
        </CardTitle>
      </CardHeader>

      <CardBody style={cardStyle}>
        {blocks.length > 0 ? (
          blocks.map(renderBlock)
        ) : (
          <p
            className="text-muted mb-0"
            style={{
              color: isDark ? "#b4b7bd" : "#6e6b7b",
            }}
          >
            محتوایی برای این مقاله ثبت نشده است.
          </p>
        )}
      </CardBody>
    </Card>
  );
};

export default NewsContent;
