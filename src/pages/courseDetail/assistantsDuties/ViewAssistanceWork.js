import { useState } from "react";
import { Edit, Eye, Send } from "react-feather";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  UncontrolledTooltip,
  Form,
  FormFeedback,
  CardText,
  CardBody,
} from "reactstrap";
import * as Yup from "yup";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import convertDate2 from "../../../@core/components/convertDate/ConvertDate2";
const ViewAssistanceWork = ({ row }) => {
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
        جزئیات وظیفه
      </UncontrolledTooltip>
      <Modal
        isOpen={formModal}
        toggle={() => setFormModal(!formModal)}
        className="modal-dialog-centered"
      >
        <ModalHeader toggle={() => setFormModal(!formModal)}>
          جزئیات وظیفه
        </ModalHeader>
        <ModalBody>
          <div className="mb-2 flex flex-column gap-1">
            <div>
              <CardText>عنوان وظیفه</CardText>
              <CardBody>{row.worktitle}</CardBody>
            </div>
            <div>
              <CardText>توضیحات وظیفه</CardText>
              <CardBody> {row.workDescribe} </CardBody>
            </div>
            <div>
              <CardText>تاریخ وظیفه</CardText>
              <CardBody>
                {" "}
                {row.workDate ? convertDate2(row.workDate) : ""}{" "}
              </CardBody>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </div>
  );
};

export default ViewAssistanceWork;
