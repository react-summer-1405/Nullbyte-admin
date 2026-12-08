
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Alert,
  Spinner,
} from "reactstrap";
import toast from "react-hot-toast";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { addBuilding, getBuildings } from "../store";

const initialForm = {
  buildingName: "",
  floor: "",
  latitude: "",
  longitude: "",
};

const AddBuildingModal = ({ isOpen, toggle }) => {
  const dispatch = useDispatch();

  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [mapReady, setMapReady] = useState(false);

  const mapContainerRef = useRef(null);

  const changeField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ساخت نقشه
  useEffect(() => {
    if (!isOpen || !mapReady || !mapContainerRef.current) {
      return;
    }

   // مرکز شهر ساری، مازندران
const sariCenter = [36.5633, 53.0601];

const map = L.map(mapContainerRef.current).setView(
  sariCenter,
  14
);

    let marker = null;

    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }
    ).addTo(map);

    map.on("click", (event) => {
      const { lat, lng } = event.latlng;

      setForm((prev) => ({
        ...prev,
        latitude: lat.toFixed(7),
        longitude: lng.toFixed(7),
      }));

      if (marker) {
        marker.setLatLng([lat, lng]);
      } else {
        marker = L.circleMarker([lat, lng], {
          radius: 9,
          color: "#7367f0",
          fillColor: "#7367f0",
          fillOpacity: 0.7,
        }).addTo(map);
      }
    });

    map.invalidateSize();

    return () => {
      map.remove();
    };
  }, [isOpen, mapReady]);

  const resetForm = () => {
    setForm(initialForm);
    setError("");
    setMapReady(false);
  };

  const handleClose = () => {
    if (submitting) return;

    resetForm();
    toggle();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const floor = Number(form.floor);
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);

    if (!form.buildingName.trim()) {
      setError("نام ساختمان را وارد کنید.");
      return;
    }

    if (
      form.floor === "" ||
      !Number.isInteger(floor) ||
      floor < 0
    ) {
      setError("تعداد طبقات معتبر نیست.");
      return;
    }

    if (
      form.latitude === "" ||
      form.longitude === "" ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      setError("موقعیت ساختمان را روی نقشه انتخاب کنید.");
      return;
    }

    const payload = {
      buildingName: form.buildingName.trim(),
      floor: floor,
      latitude: String(form.latitude),
      longitude: String(form.longitude),
    };

    try {
      setSubmitting(true);

      await dispatch(addBuilding(payload)).unwrap();

      toast.success("ساختمان با موفقیت اضافه شد");

      resetForm();
      toggle();

      dispatch(getBuildings());
    } catch (err) {
      setError(
        typeof err === "string"
          ? err
          : "خطا در ثبت ساختمان"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={handleClose}
      onOpened={() => setMapReady(true)}
      onClosed={() => setMapReady(false)}
      size="lg"
      centered
      backdrop={submitting ? "static" : true}
      keyboard={!submitting}
    >
      <Form onSubmit={handleSubmit} dir="rtl">
        <ModalHeader toggle={submitting ? undefined : handleClose}>
          اضافه کردن ساختمان
        </ModalHeader>

        <ModalBody>
          {error && (
            <Alert color="danger">{error}</Alert>
          )}

          <FormGroup>
            <Label>نام ساختمان</Label>
            <Input
              type="text"
              value={form.buildingName}
              placeholder="نام ساختمان را وارد کنید"
              onChange={(e) =>
                changeField("buildingName", e.target.value)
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
              placeholder="طبقه را وارد کنید"
              onChange={(e) =>
                changeField("floor", e.target.value)
              }
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>انتخاب موقعیت</Label>

            <div
              ref={mapContainerRef}
              style={{
                height: "300px",
                width: "100%",
                borderRadius: "10px",
                overflow: "hidden",
                zIndex: 0,
              }}
            />

            <small className="text-muted d-block mt-1">
              برای انتخاب موقعیت ساختمان روی نقشه کلیک کنید.
            </small>
          </FormGroup>

          <div className="d-flex gap-1">
            <FormGroup className="flex-grow-1">
              <Label>عرض جغرافیایی</Label>
              <Input
                value={form.latitude}
                placeholder="Latitude"
                readOnly
              />
            </FormGroup>

            <FormGroup className="flex-grow-1">
              <Label>طول جغرافیایی</Label>
              <Input
                value={form.longitude}
                placeholder="Longitude"
                readOnly
              />
            </FormGroup>
          </div>
        </ModalBody>

        <ModalFooter className="justify-content-between">
          <Button
            type="button"
            color="secondary"
            outline
            onClick={handleClose}
            disabled={submitting}
          >
            انصراف
          </Button>

          <Button
            type="submit"
            color="primary"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Spinner size="sm" className="me-50" />
                در حال ثبت...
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

export default AddBuildingModal;
