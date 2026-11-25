import Wizard from "@components/wizard";

const AddNews = () => {
  return (
    <div className="content-body">
      <div className="mb-2">
        <h3>افزودن مقاله جدید</h3>
        <p>اطلاعات مقاله جدید را در مراحل زیر وارد کنید.</p>
      </div>

      <Wizard
        type="horizontal"
        steps={[]}
      />
    </div>
  );
};

export default AddNews;