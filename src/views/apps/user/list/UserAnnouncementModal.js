
import { useEffect, useState } from "react";
import {
  Modal,
  ModalBody,
  Input,
  Label,
  Button,
  Spinner,
} from "reactstrap";
import { X } from "react-feather";
import toast from "react-hot-toast";

import apiClient from "../../../../services/apiClient";

const UserAnnouncementModal = ({ user, onClose }) => {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMessage("");
  }, [user?.id]);

  const handleSubmit = async () => {
    if (!message.trim() || !user?.id || loading) return;

    setLoading(true);

    try {
      const response = await apiClient.post(
        "/v2/notification/alert/add",
        {
          message: message.trim(),
          userId: Number(user.id),
        }
      );

      if (response.data?.success === false) {
        throw new Error(
          response.data?.message || "ارسال اعلان ناموفق بود"
        );
      }

      toast.success("اعلان با موفقیت ارسال شد");

      setMessage("");
      onClose();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "خطا در ارسال اعلان"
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
        <h4 className="mb-0">اعلان</h4>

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
        <div className="mb-2">
          <Label className="form-label">
            متن اعلان
          </Label>

          <Input
            type="textarea"
            rows="5"
            placeholder="متن اعلان"
            value={message}
            disabled={loading}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="d-flex justify-content-between align-items-center mt-2">
          <Button
            color="primary"
            onClick={handleSubmit}
            disabled={!message.trim() || loading}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال ارسال...
              </>
            ) : (
              "ذخیره تغییرات"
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

export default UserAnnouncementModal;
