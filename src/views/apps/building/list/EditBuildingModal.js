
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Modal,
  ModalBody,
  ModalFooter,
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Alert,
  Spinner,
} from "reactstrap";
import { X } from "react-feather";
import toast from "react-hot-toast";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import {
  updateBuilding,
  updateBuildingStatus,
  getBuildings,
} from "../store";

const sariCenter = [36.5633, 53.0601];

const isValidLocation = (lat, lng) =>
  lat !== "" &&
  lng !== "" &&
  lat != null &&
  lng != null &&
  Number.isFinite(Number(lat)) &&
  Number.isFinite(Number(lng)) &&
  Number(lat) >= -90 &&
  Number(lat) <= 90 &&
  Number(lng) >= -180 &&
  Number(lng) <= 180;

const EditBuildingModal = ({ isOpen, toggle, building }) => {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    buildingName: "",
    floor: "",
    latitude: "",
    longitude: "",
    active: true,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mapReady, setMapReady] = useState(false);

  const mapContainerRef = useRef(null);

  // پر کردن فرم با اطلاعات ساختمان
  useEffect(() => {
    if (!isOpen || !building) return;

    setForm({
      buildingName: building.buildingName ?? "",
      floor: building.floor ?? "",
      latitude: building.latitude ?? "",
      longitude: building.longitude ?? "",
      active: building.active ?? true,
    });

    setError("");
  }, [isOpen, building]);

  // ساخت نقشه
  useEffect(() => {
    if (!isOpen || !mapReady || !mapContainerRef.current) {
      return;
    }

    const hasLocation = isValidLocation(
      building?.latitude,
      building?.longitude
    );

    const initialPosition = hasLocation
      ? [
          Number(building.latitude),
          Number(building.longitude),
        ]
      : sariCenter;

    const initialZoom = hasLocation ? 15 : 14;

    const map = L.map(mapContainerRef.current, {
      center: initialPosition,
      zoom: initialZoom,
      zoomControl: true,
    });

    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }
    ).addTo(map);

    let marker = null;

    const setMarker = (lat, lng) => {
      if (marker) {
        marker.setLatLng([lat, lng]);
      } else {
        marker = L.circleMarker([lat, lng], {
          radius: 8,
          color: "#ffffff",
          weight: 2,
          fillColor: "#7367f0",
          fillOpacity: 1,
        }).addTo(map);
      }
    };

    if (hasLocation) {
      setMarker(
        Number(building.latitude),
        Number(building.longitude)
      );
    }

    map.on("click", (event) => {
      const { lat, lng } = event.latlng;

      setMarker(lat, lng);

      setForm((prev) => ({
        ...prev,
        latitude: lat.toFixed(7),
        longitude: lng.toFixed(7),
      }));
    });

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
    };
  }, [isOpen, mapReady, building]);

  const handleClose = () => {
    if (loading) return;
    toggle();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!building?.id) {
      setError("شناسه ساختمان مشخص نیست.");
      return;
    }

    if (!form.buildingName.trim()) {
      setError("نام ساختمان را وارد کنید.");
      return;
    }

    const floor = Number(form.floor);

    if (
      form.floor === "" ||
      !Number.isInteger(floor) ||
      floor < 0
    ) {
      setError("تعداد طبقات معتبر نیست.");
      return;
    }

    const detailsChanged =
      form.buildingName.trim() !== building.buildingName ||
      floor !== Number(building.floor) ||
      String(form.latitude) !== String(building.latitude) ||
      String(form.longitude) !== String(building.longitude);

    const statusChanged =
      form.active !== building.active;

    if (!detailsChanged && !statusChanged) {
      toast("تغییری اعمال نشده است");
      return;
    }

    // فقط هنگام ویرایش اطلاعات، مختصات بررسی می‌شوند
    if (
      detailsChanged &&
      !isValidLocation(form.latitude, form.longitude)
    ) {
      setError("موقعیت معتبر ساختمان را انتخاب کنید.");
      return;
    }

    const payload = {
      id: building.id,
      buildingName: form.buildingName.trim(),
      floor,
      latitude: String(form.latitude),
      longitude: String(form.longitude),
    };

    try {
      setLoading(true);

      // ویرایش اطلاعات ساختمان
      if (detailsChanged) {
        await dispatch(updateBuilding(payload)).unwrap();
      }

      // فعال یا غیرفعال کردن ساختمان
      if (statusChanged) {
        await dispatch(
          updateBuildingStatus({
            id: building.id,
            active: form.active,
          })
        ).unwrap();
      }

      await dispatch(getBuildings()).unwrap();

      toast.success("تغییرات ساختمان با موفقیت ذخیره شد");
      toggle();
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "خطا در ذخیره تغییرات ساختمان"
      );

      // ممکن است بخشی از تغییرات ذخیره شده باشد
      dispatch(getBuildings());
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={handleClose}
      centered
      size="lg"
      onOpened={() => setMapReady(true)}
      onClosed={() => setMapReady(false)}
      backdrop={loading ? "static" : true}
      keyboard={!loading}
    >
      <Form onSubmit={handleSubmit} dir="rtl">
        <div className="modal-header d-flex justify-content-between">
          <h4 className="modal-title">ویرایش ساختمان</h4>

          <button
            type="button"
            className="border-0 bg-transparent text-body"
            onClick={handleClose}
            disabled={loading}
            aria-label="بستن"
          >
            <X size={20} />
          </button>
        </div>

        <ModalBody>
          {error && <Alert color="danger">{error}</Alert>}

          <FormGroup>
            <Label>نام ساختمان</Label>
            <Input
              type="text"
              value={form.buildingName}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  buildingName: e.target.value,
                }))
              }
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>طبقه</Label>
            <Input
              type="number"
              min="0"
              step="1"
              value={form.floor}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  floor: e.target.value,
                }))
              }
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>انتخاب موقعیت ساختمان</Label>

            <div
  ref={mapContainerRef}
  style={{
    height: "200px",
    width: "100%",
    borderRadius: "8px",
    overflow: "hidden",
    zIndex: 0,
  }}
/>

            <small className="text-muted d-block mt-1">
              برای تغییر موقعیت روی نقشه کلیک کنید.
            </small>
          </FormGroup>

          <div className="d-flex gap-1">
            <FormGroup className="flex-grow-1">
              <Label>عرض جغرافیایی</Label>
              <Input value={form.latitude} readOnly />
            </FormGroup>

            <FormGroup className="flex-grow-1">
              <Label>طول جغرافیایی</Label>
              <Input value={form.longitude} readOnly />
            </FormGroup>
          </div>

          <FormGroup className="mt-2">
            <Label>وضعیت ساختمان</Label>
            <Input
              type="select"
              value={String(form.active)}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  active: e.target.value === "true",
                }))
              }
            >
              <option value="true">فعال</option>
              <option value="false">غیرفعال</option>
            </Input>
          </FormGroup>
        </ModalBody>

        <ModalFooter className="justify-content-between">
          <Button
            type="button"
            color="secondary"
            outline
            onClick={handleClose}
            disabled={loading}
          >
            انصراف
          </Button>

          <Button
            type="submit"
            color="primary"
            disabled={loading || !building}
          >
            {loading ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال ذخیره...
              </>
            ) : (
              "ذخیره تغییرات"
            )}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default EditBuildingModal;
