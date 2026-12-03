import { useMutation } from "@tanstack/react-query";
import { acceptComment } from "../../Post";

export const { mutateAcceptComment } = useMutation({
  mutationFn: acceptComment,
});
