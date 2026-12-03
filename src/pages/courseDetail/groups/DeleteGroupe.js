import { useState } from "react";
import { Trash2 } from "react-feather";
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Label,
  Input,
  UncontrolledTooltip,
  Form,
  FormFeedback,
} from "reactstrap";
import { useMutation, useQuery } from "@tanstack/react-query";
import { deleteGroupe } from "../../../core/Delete";
import toast from "react-hot-toast";

const DeleteGroupe = ({ row }) => {
  const [formModal, setFormModal] = useState(false);
  const toggle = () => setFormModal((prev) => !prev);

  const { mutate, isPending, isSuccess } = useMutation({
    mutationKey: ["deleteGroup"],
    mutationFn: deleteGroupe,
  });

  const handleDelete = (id) => {
    const loading = toast.loading("دزحال حذف دوره");
    mutate(
      { Id: row.id },
      {
        onSuccess: () => {
          toast.dismiss(loading);
          toast.success("گروه با موفقیت حذف شد");
        },
        onError: (error) => {
          toast.dismiss(loading);
          toast.error(error.response.data.message);
        },
      },
    );
  };

  return (
    <div dir="rtl" className="demo-inline-spacing">
      <div>
        <Trash2
          id={`send-tooltip-${row.id}`}
          className="cursor-pointer"
          size={17}
          onClick={toggle}
        />
        <UncontrolledTooltip placement="top" target={`send-tooltip-${row.id}`}>
          حذف گروه
        </UncontrolledTooltip>
        <Modal
          isOpen={formModal}
          toggle={() => setFormModal(!formModal)}
          className="modal-dialog-centered"
        >
          <ModalHeader toggle={() => setFormModal(!formModal)}>
            حذف گروه
          </ModalHeader>
          <ModalBody>
            <div className="d-flex gap-1">
              <p>آیا از حذف </p>
              <p className="text-light font-bold">{row.groupName}</p>
              <p>اطمینان دارید؟</p>
            </div>
          </ModalBody>
          <ModalFooter className="justify-content-between">
            <Button
              outline
              color="secondary"
              onClick={() => {
                setFormModal(!formModal);
              }}
            >
              انصراف
            </Button>
            <Button
              type="submit"
              color="danger"
              onClick={() => {
                handleDelete(row.id)(
                  isSuccess ? setFormModal(!formModal) : null,
                );
              }}
              disabled={isPending}
              form={`reply-form-${row.id}`}
            >
              حذف دوره
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </div>
  );
};

export default DeleteGroupe;
