
import { useSelector } from "react-redux";
import {
  Modal,
  ModalBody,
  ModalFooter,
  Button,
  Badge,
} from "reactstrap";
import { X, MapPin } from "react-feather";

const BuildingDetailsModal = ({
  isOpen,
  toggle,
  buildingId,
  onEdit,
}) => {
  // دریافت لیست ساختمان‌ها از Redux
  const buildings = useSelector(
    (state) => state.buildings.data
  );

  // پیدا کردن ساختمان انتخاب‌شده با شناسه
  const building = buildings.find(
    (item) => item.id === buildingId
  );

  const lat = building?.latitude;
  const lng = building?.longitude;

  const validLocation =
    lat != null &&
    lng != null &&
    String(lat).trim() !== "" &&
    String(lng).trim() !== "" &&
    Number.isFinite(Number(lat)) &&
    Number.isFinite(Number(lng)) &&
    Number(lat) >= -90 &&
    Number(lat) <= 90 &&
    Number(lng) >= -180 &&
    Number(lng) <= 180;

  return (
    <Modal
      isOpen={isOpen}
      toggle={toggle}
      centered
      style={{ maxWidth: "520px" }}
      contentClassName="border-0 overflow-hidden"
    >
      <div dir="rtl">
        {/* هدر */}
        <div className="d-flex align-items-center justify-content-between px-2 py-1">
          <h5 className="mb-0">ساختمان</h5>

          <button
            type="button"
            onClick={toggle}
            className="border-0 bg-transparent"
            style={{ color: "inherit" }}
            aria-label="بستن"
          >
            <X size={22} />
          </button>
        </div>

        <ModalBody className="px-2 py-2">
          {building ? (
            <div className="d-flex flex-column gap-2">
              {/* نام ساختمان */}
              <div>
                <h6 className="mb-50">نام ساختمان</h6>
                <span className="text-muted">
                  {building.buildingName || "نامشخص"}
                </span>
              </div>

              {/* طبقه */}
              <div>
                <h6 className="mb-50">طبقه</h6>
                <span className="text-muted">
                  {building.floor ?? "نامشخص"}
                </span>
              </div>

              {/* موقعیت */}
              <div>
                <h6 className="mb-50">موقعیت ساختمان</h6>

                {validLocation ? (
                  <a
                    href={`https://www.google.com/maps?q=${lat},${lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-inline-flex align-items-center gap-50"
                  >
                    <MapPin size={15} />
                    مشاهده موقعیت روی نقشه
                  </a>
                ) : (
                  <span className="text-muted">
                    موقعیت ثبت نشده
                  </span>
                )}
              </div>

              {/* وضعیت */}
              <div>
                <h6 className="mb-50">وضعیت</h6>

                {typeof building.active === "boolean" ? (
                  <Badge
                    color={
                      building.active
                        ? "light-success"
                        : "light-secondary"
                    }
                    pill
                  >
                    {building.active ? "فعال" : "غیرفعال"}
                  </Badge>
                ) : (
                  <span className="text-muted">نامشخص</span>
                )}
              </div>
            </div>
          ) : (
            <p className="mb-0 text-muted">
              اطلاعات ساختمان موجود نیست.
            </p>
          )}
        </ModalBody>

        {/* دکمه‌ها */}
        <ModalFooter className="justify-content-between px-2">
          <Button color="secondary" outline onClick={toggle}>
            انصراف
          </Button>

          <Button
            color="primary"
            disabled={!building || !onEdit}
            onClick={() => onEdit?.(building)}
          >
            ویرایش
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
};

export default BuildingDetailsModal;
