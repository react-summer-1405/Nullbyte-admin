import { useState } from "react";
import { Eye } from "react-feather";
import {
  Modal,
  ModalHeader,
  ModalBody,
  UncontrolledTooltip,
  CardText,
  CardBody,
} from "reactstrap";

const ViewDepartment = ({ row }) => {
  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);
  return (
    <div>
      <Eye
        id={`send-tooltip-${row.id}`}
        className="cursor-pointer"
        size={17}
        onClick={toggle}
      />
      <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
        جزئیات دپارتمان
      </UncontrolledTooltip>
      <Modal
        isOpen={formModal}
        toggle={() => setFormModal(!formModal)}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={() => setFormModal(!formModal)}>
          جزئیات دپارتمان
        </ModalHeader>
        <ModalBody>
          <div className="mb-2 flex flex-column gap-1">
            <div>
              <CardText> نام دپارتمان</CardText>
              <CardBody className="font-bold ">{row.depName}</CardBody>
            </div>
            <div>
              <CardText> ساختمان</CardText>
              <CardBody className="font-bold"> {row.buildingName} </CardBody>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default ViewDepartment;
