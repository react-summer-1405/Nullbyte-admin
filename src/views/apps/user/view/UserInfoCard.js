import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import { updateUser } from "../store";
import toast from "react-hot-toast";
import DatePicker from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import gregorian from 'react-date-object/calendars/gregorian'
import gregorian_en from 'react-date-object/locales/gregorian_en'

// ** Reactstrap
import {
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Row,
  Col,
  Form,
  Label,
  Input,
  Button,
  Badge,
} from "reactstrap";

// ** Styles
import "@styles/react/apps/app-users.scss";

const roleLabels = {
  admin: "مدیر",
  superadmin: "مدیر ارشد",
  teacher: "مدرس",
  student: "دانشجو",
};

const roleColors = {
  admin: "light-success",
  superadmin: "light-danger",
  teacher: "light-info",
  student: "light-primary",
};

const getUserValues = (user) => ({
  firstName: user?.fName ?? "",
  lastName: user?.lName ?? "",
  userName: user?.userName ?? "",
  gmail: user?.gmail ?? "",
  phoneNumber: user?.phoneNumber ?? "",
  recoveryEmail: user?.recoveryEmail ?? "",
  userAbout: user?.userAbout ?? "",
  telegramLink: user?.telegramLink ?? "",
  homeAdderess: user?.homeAdderess ?? "",
  nationalCode: user?.nationalCode ?? "",
  linkdinProfile: user?.linkdinProfile ?? "",
  active: String(user?.active ?? false),
  isDelete: String(user?.isDelete ?? false),
  isTeacher: String(
    user?.roles?.some(
      (role) => String(role?.roleName ?? role).toLowerCase() === "teacher",
    ) ?? false,
  ),

  isStudent: String(
    user?.roles?.some(
      (role) => String(role?.roleName ?? role).toLowerCase() === "student",
    ) ?? false,
  ),
  twoStepAuth: String(user?.twoStepAuth ?? false),
  receiveMessageEvent: String(user?.receiveMessageEvent ?? false),
  gender: String(user?.gender ?? false),
  birthDay: user?.birthDay ? user.birthDay.slice(0, 10) : "",
});

const UserInfoCard = ({ selectedUser }) => {
  const [imageError, setImageError] = useState(false);

  const { control, reset, handleSubmit, getValues } = useForm({
    defaultValues: getUserValues(selectedUser),
  });

  useEffect(() => {
    reset(getUserValues(selectedUser));
    setImageError(false);
  }, [selectedUser, reset]);

  const fullName =
    [selectedUser?.fName, selectedUser?.lName].filter(Boolean).join(" ") ||
    selectedUser?.fullName ||
    selectedUser?.userName ||
    "-";

  const roles = (
    Array.isArray(selectedUser?.roles)
      ? selectedUser.roles
      : selectedUser?.role
      ? [selectedUser.role]
      : []
  )
    .map((role) => (typeof role === "string" ? role : role?.roleName ?? ""))
    .filter(Boolean);

  const avatar = selectedUser?.currentPictureAddress || selectedUser?.avatar;

  const registrationDate = selectedUser?.insertDate
    ? new Date(selectedUser.insertDate)
    : null;

  const formattedDate =
    registrationDate && !Number.isNaN(registrationDate.getTime())
      ? registrationDate.toLocaleDateString("fa-IR")
      : "-";

  const fields = [
    { name: "firstName", label: "نام" },
    { name: "lastName", label: "نام خانوادگی" },
    { name: "gmail", label: "ایمیل", type: "email" },
    { name: "phoneNumber", label: "شماره تلفن", type: "tel" },

    { name: "recoveryEmail", label: "ایمیل بازیابی", type: "email" },
    { name: "userAbout", label: "درباره من" },
    { name: "telegramLink", label: "آدرس تلگرام" },
    { name: "homeAdderess", label: "آدرس محل سکونت" },

    { name: "nationalCode", label: "کد ملی" },
    { name: "linkdinProfile", label: "پروفایل لینکدین" },
    {
      name: "active",
      label: "وضعیت",
      options: [
        { value: "true", label: "فعال" },
        { value: "false", label: "غیرفعال" },
      ],
    },
    {
      name: "isDelete",
      label: "حذف",
      options: [
        { value: "false", label: "حذف نشده" },
        { value: "true", label: "حذف شده" },
      ],
    },

    {
      name: "isTeacher",
      label: "استاد",
      options: [
        { value: "true", label: "استاد است" },
        { value: "false", label: "استاد نیست" },
      ],
    },
    {
      name: "isStudent",
      label: "دانشجو",
      options: [
        { value: "true", label: "دانشجو است" },
        { value: "false", label: "دانشجو نیست" },
      ],
    },
    {
      name: "twoStepAuth",
      label: "احراز هویت دو مرحله‌ای",
      options: [
        { value: "true", label: "فعال" },
        { value: "false", label: "غیرفعال" },
      ],
    },
    {
      name: "receiveMessageEvent",
      label: "دریافت رویداد پیام",
      options: [
        { value: "true", label: "فعال" },
        { value: "false", label: "غیرفعال" },
      ],
    },

    {
      name: "gender",
      label: "جنسیت",
      options: [
        { value: "true", label: "مذکر" },
        { value: "false", label: "مونث" },
      ],
    },
    { name: "birthDay", label: "تاریخ تولد", type: "date" },
    { name: "insertDate", label: "تاریخ ثبت حساب", readOnly: true },
    { name: "password", label: "رمز عبور", password: true },
  ];

  const dispatch = useDispatch();
  const [isSaving, setIsSaving] = useState(false);

  const onSubmit = async (data) => {
    const payload = {
      id: selectedUser.id,

      fName: data.firstName,
      lName: data.lastName,
      userName: data.userName,
      gmail: data.gmail,
      phoneNumber: data.phoneNumber,

      active: data.active === "true",
      isDelete: data.isDelete === "true",
      isTecher: data.isTeacher === "true",
      isStudent: data.isStudent === "true",

      recoveryEmail: data.recoveryEmail || null,
      twoStepAuth: data.twoStepAuth === "true",
      userAbout: data.userAbout,

      currentPictureAddress: selectedUser.currentPictureAddress ?? "",

      linkdinProfile: data.linkdinProfile,
      telegramLink: data.telegramLink,
      homeAdderess: data.homeAdderess,
      nationalCode: data.nationalCode,

      receiveMessageEvent: data.receiveMessageEvent === "true",

      gender: data.gender === "true",

      latitude: selectedUser.latitude ?? "",
      longitude: selectedUser.longitude ?? "",

      insertDate: selectedUser.insertDate,

      birthDay: data.birthDay
        ? new Date(`${data.birthDay}T00:00:00.000Z`).toISOString()
        : selectedUser.birthDay ?? null,
    };

    setIsSaving(true);

    try {
      await dispatch(updateUser(payload)).unwrap();
      toast.success("اطلاعات کاربر با موفقیت ویرایش شد");
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "خطا در ویرایش اطلاعات کاربر",
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card dir="rtl">
      <CardBody className="pt-2">
        <div className="d-flex align-items-center gap-1 mb-3">
          {avatar && !imageError ? (
            <img
              src={avatar}
              alt="تصویر کاربر"
              onError={() => setImageError(true)}
              className="rounded"
              style={{
                width: "75px",
                height: "75px",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              className="rounded bg-light-primary text-primary d-flex align-items-center justify-content-center"
              style={{
                width: "75px",
                height: "75px",
                fontSize: "24px",
                flexShrink: 0,
              }}
            >
              {fullName.charAt(0)}
            </div>
          )}

          <div>
            <h5 className="mb-50">{fullName}</h5>

            <div className="d-flex flex-wrap gap-50">
              {roles.map((role, index) => {
                const key = String(role).toLowerCase();

                return (
                  <Badge
                    key={`${key}-${index}`}
                    color={roleColors[key] || "light-secondary"}
                  >
                    {roleLabels[key] || role}
                  </Badge>
                );
              })}
            </div>
          </div>
        </div>

        {/* User Information */}
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            {fields.map((field) => (
              <Col
                key={field.name}
                xl="3"
                lg="3"
                md="6"
                sm="12"
                className="mb-1"
              >
               
<Label className='form-label' for={field.name}>
  {field.label}
</Label>

{field.name === 'birthDay' ? (
  <Controller
    name='birthDay'
    control={control}
    render={({ field: inputField }) => (
      <DatePicker
        calendar={persian}
        locale={persian_fa}
        format='YYYY/MM/DD'
        calendarPosition='bottom-right'
        value={
          inputField.value
            ? new Date(`${inputField.value}T12:00:00`)
            : null
        }
        onChange={date => {
          if (!date) {
            inputField.onChange('')
            return
          }

          const gregorianDate = date
            .convert(gregorian, gregorian_en)
            .format('YYYY-MM-DD')

          inputField.onChange(gregorianDate)
        }}
        inputClass='form-control text-end'
        containerStyle={{ width: '100%' }}
        placeholder='انتخاب تاریخ تولد'
      />
    )}
  />
) : field.readOnly ? (
  <Input
    id={field.name}
    value={formattedDate}
    readOnly
    className='text-end'
  />
) : field.password ? (

                  <Input
                    id={field.name}
                    type="password"
                    value=""
                    placeholder="••••••••"
                    readOnly
                    title="رمز عبور فعلی قابل نمایش نیست"
                    className="text-end"
                  />
                ) : (
                  <Controller
                    name={field.name}
                    control={control}
                    render={({ field: inputField }) =>
                      field.options ? (
                        <Input
                          {...inputField}
                          id={field.name}
                          type="select"
                          className="text-end"
                        >
                          {field.options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </Input>
                      ) : (
                        <Input
                          {...inputField}
                          id={field.name}
                          type={field.type || "text"}
                          placeholder={field.label}
                          className="text-end"
                        />
                      )
                    }
                  />
                )}
              </Col>
            ))}
          </Row>

          <div className="d-flex justify-content-start mt-2">
            <Button type="submit" color="primary" disabled={isSaving}>
              {isSaving ? "در حال ذخیره..." : "ذخیره تغییرات"}
            </Button>
          </div>
        </Form>
      </CardBody>
    </Card>
  );
};

export default UserInfoCard;
