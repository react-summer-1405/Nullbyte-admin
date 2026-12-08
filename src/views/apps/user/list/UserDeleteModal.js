
import { useState } from "react";
import {
  Modal,
  ModalBody,
  Button,
  Spinner
} from "reactstrap";
import { X, AlertTriangle } from "react-feather";
import toast from "react-hot-toast";

import { useDispatch } from "react-redux";
import { deleteUser } from "../store";

const UserDeleteModal = ({ user, onClose, onDeleted }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!user || loading) return;

    setLoading(true);

    try {
      await dispatch(deleteUser(user.id)).unwrap();

      toast.success("کاربر با موفقیت حذف شد");

      if (onDeleted) await onDeleted();

      onClose();
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : error?.message || "حذف کاربر انجام نشد"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={Boolean(user)}
      toggle={loading ? undefined : onClose}
      centered
      dir="rtl"
    >
      <div className="d-flex justify-content-between align-items-center px-2 pt-2 pb-1">
        <h4 className="mb-0">حذف کاربر</h4>

        <button
          type="button"
          className="btn btn-sm btn-flat-secondary p-0"
          onClick={onClose}
          disabled={loading}
          aria-label="بستن"
        >
          <X size={20} />
        </button>
      </div>

      <ModalBody>
        <div className="d-flex align-items-center gap-1 mb-2">
          <AlertTriangle size={22} className="text-danger" />

          <span>
            آیا از حذف کاربر
            <strong> {user?.fullName} </strong>
            اطمینان دارید؟
          </span>
        </div>

        <div className="d-flex gap-1 justify-content-end">
          <Button
            color="danger"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال حذف...
              </>
            ) : (
              "حذف کاربر"
            )}
          </Button>

          <Button
            color="secondary"
            outline
            onClick={onClose}
            disabled={loading}
          >
            انصراف
          </Button>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default UserDeleteModal;
