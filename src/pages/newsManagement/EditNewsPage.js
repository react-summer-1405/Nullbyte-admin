import EditNews from "@components/newsManagement/editNewsPage/EditNewsPage";
import Breadcrumbs from "@components/breadcrumbs";

const EditNewsPage = () => {
  return (
    <>
      <Breadcrumbs
        title="ویرایش مقاله"
        data={[
          { title: "مدیریت اخبار" },
          { title: "ویرایش مقاله" },
        ]}
      />
      <EditNews />
    </>
  );
};

export default EditNewsPage;