import { useMutation } from "@tanstack/react-query";
import { Check } from "react-feather";
import { acceptComment } from "../../../core/Post";
import toast from "react-hot-toast";

const AcceptButton = ({ id }) => {
  const { mutate } = useMutation({
    mutationFn: acceptComment,
  });
  const handleAccept = (id) => {
    const loading = toast.loading("درحال تائید دیدگاه...");
    mutate(
      { CommentCourseId: id },
      {
        onSuccess: () => {
          toast.dismiss(loading);
          toast.success("کامنت تائید شد");
        },
        onError: () => {
          toast.dismiss(loading);
          toast.error("خطایی رخ داده");
        },
      },
    );
  };
  return (
    <Check
      className="cursor-pointer"
      size={17}
      onClick={() => mutate({ CommentCourseId: id })}
    />
  );
};

export default AcceptButton;
