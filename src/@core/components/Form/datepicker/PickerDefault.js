// ** React Imports
import { Fragment, useState, useRef, useEffect } from "react";

// ** Reactstrap Imports
import { Input } from "reactstrap";

// ** Third Party Components
import { Calendar } from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import "react-multi-date-picker/styles/backgrounds/bg-dark.css";
import { useDispatch } from "react-redux";
import { setCourse } from "../../../../redux/course-creation/CourseCreationState";

const PickerDefault = ({ placeholder, onDateChange, id, name, value }) => {
  // ** State
  const [picker, setPicker] = useState(null);
  const [show, setShow] = useState(false);
  const wrapperRef = useRef(null);

  const dispatch = useDispatch();
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShow(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDate = (date) => {
    setPicker(date);
    const iso = date
      ? date.convert(persian, persian_fa).format("YYYY-MM-DD")
      : null;

    onDateChange?.(iso);
    setShow(false);
  };

  return (
    <Fragment>
      <div ref={wrapperRef} style={{ position: "relative" }}>
        <Input
          readOnly
          placeholder={placeholder}
          className="form-control"
          value={picker ? picker.format("YYYY/MM/DD") : value}
          onClick={() => setShow(true)}
          id={id}
          name={name}
        />

        {show && (
          <div
            style={{
              position: "absolute",
              bottom: "40px",
              right: "100px",
              zIndex: "1000",
            }}
          >
            <Calendar
              calendar={persian}
              locale={persian_fa}
              value={picker}
              onChange={handleDate}
              className="bg-light"
            />
          </div>
        )}
      </div>
    </Fragment>
  );
};

export default PickerDefault;
