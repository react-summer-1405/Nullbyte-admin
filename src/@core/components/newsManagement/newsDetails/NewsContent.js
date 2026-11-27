
import { Card, CardHeader, CardTitle, CardBody } from "reactstrap";

const NewsContent = ({ describe }) => {
  let blocks = [];

  try {
    const content = JSON.parse(describe || "{}");
    blocks = content.blocks || [];
  } catch {
    blocks = [];
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle tag="h4">
          محتوای مقاله
        </CardTitle>
      </CardHeader>

      <CardBody>
        {blocks.length > 0 ? (
          blocks.map((block, index) => {
            if (block.type === "paragraph") {
              return (
                <p
                  key={block.id || index}
                  className="mb-2"
                  style={{
                    lineHeight: "2",
                    textAlign: "justify",
                  }}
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
                >
                  {block.data?.items?.map((item, itemIndex) => (
                    <li key={itemIndex} className="mb-1">
                      {typeof item === "string"
                        ? item
                        : item.content}
                    </li>
                  ))}
                </ListTag>
              );
            }

            return null;
          })
        ) : (
          <p className="text-muted mb-0">
            محتوایی برای این مقاله ثبت نشده است.
          </p>
        )}
      </CardBody>
    </Card>
  );
};

export default NewsContent;
