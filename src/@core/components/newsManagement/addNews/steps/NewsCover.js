
import {
  Row,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Button,
} from "reactstrap";
import { ChevronRight, ChevronLeft } from "react-feather";
import FileUploaderMultiple from "./FileUploaderMultiple";

const NewsCover = ({ stepper, selectedImage, setSelectedImage }) => {
  return (
    <Row>
      <CardHeader>
        <CardTitle tag="h4">کاور مقاله</CardTitle>
      </CardHeader>

      <CardBody>
        <FileUploaderMultiple
          onFilesChange={setSelectedImage}
        />

        <div className="d-flex justify-content-between mt-2">
          <Button
            type="button"
            color="secondary"
            outline
            onClick={() => stepper?.previous()}
          >
            <ChevronRight size={16} className="me-50" />
            مرحله قبل
          </Button>

          <Button
            type="button"
            color="primary"
            onClick={() => stepper?.next()}
            disabled={!selectedImage || !stepper}
          >
            مرحله بعد
            <ChevronLeft size={16} className="ms-50" />
          </Button>
        </div>
      </CardBody>
    </Row>
  );
};

export default NewsCover;
