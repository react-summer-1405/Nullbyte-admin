import ConvertDate from "./ConvertDate";
const option = {
  1: "فروردین",
  2: "اردیبهشت",
  3: "خرداد",
  4: "تیر",
  5: "مرداد",
  6: "شهریور",
  7: "مهر",
  8: "آبان",
  9: "آذر",
  10: "دی",
  11: "بهمن",
  12: "اسفند",
};
const convertDate2 = (date) => {
  const toEnglishDigits = (str) =>
    str.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
  const [year, month, day] = ConvertDate(date).split("/");

  const newDate = ` ${day} ${option[toEnglishDigits(month)]} ${year} `;
  console.log("newDate", newDate.toString());
  return newDate;
};
export default convertDate2;
