import AddNews from "@components/newsManagement/addNews/AddNews";
import Breadcrumbs from "@components/breadcrumbs";

const AddNewsPage = () => {
  return (
    <>
      <Breadcrumbs
        title="افزودن مقاله جدید"
        data={[
          { title: "مدیریت اخبار" },
          { title: "افزودن مقاله جدید" },
        ]}
      />
      <AddNews />
    </>
  );
};

export default AddNewsPage;