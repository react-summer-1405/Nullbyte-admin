// ** Reactstrap Imports
import {
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  CardText,
  Input,
} from "reactstrap";

const TextareaDefault = ({ placeholder, onChange, text }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle tag="h4">{text}</CardTitle>
      </CardHeader>

      <CardBody>
        <CardText></CardText>
        <Input
          type="textarea"
          className=""
          name="text"
          id="exampleText"
          rows="10"
          placeholder={placeholder}
          onChange={onChange}
        />
      </CardBody>
    </Card>
  );
};
export default TextareaDefault;
