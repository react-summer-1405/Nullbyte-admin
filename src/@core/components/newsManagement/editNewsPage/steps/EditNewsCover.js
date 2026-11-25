
import {
  Row,
  Card,
  CardHeader,
  CardTitle,
  CardBody,
  Button,
} from "reactstrap";
import { ChevronRight, ChevronLeft } from "react-feather";
import FileUploaderMultiple from "../../addNews/steps/FileUploaderMultiple";

const EditNewsCover = ({
  stepper,
  selectedImage,
  setSelectedImage,
  imagePreview,
}) => {
  return (
    <Row>
      <Card>
        <CardHeader>
          <CardTitle tag="h4">ویرایش کاور مقاله</CardTitle>
        </CardHeader>

        <CardBody>
          {imagePreview && (
            <div className="mb-2">
              <p>تصویر فعلی مقاله:</p>
              <img
                src={imagePreview}
                alt="کاور مقاله"
                style={{
                  width: "100%",
                  maxWidth: "350px",
                  maxHeight: "220px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            </div>
          )}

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
              disabled={!stepper}
            >
              مرحله بعد
              <ChevronLeft size={16} className="ms-50" />
            </Button>
          </div>
        </CardBody>
      </Card>
    </Row>
  );
};

export default EditNewsCover;
