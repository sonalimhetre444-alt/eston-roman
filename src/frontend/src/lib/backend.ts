import { createActor, type ContactCategory } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";

export interface InquiryInput {
  category: ContactCategory;
  name: string;
  email: string;
  message: string;
}

export function useSubmitInquiry() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (input: InquiryInput) => {
      if (!actor) throw new Error("Backend is not ready");
      return actor.submitInquiry(
        input.category,
        input.name,
        input.email,
        input.message,
      );
    },
  });
}

export function useSubscribeNewsletter() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (email: string) => {
      if (!actor) throw new Error("Backend is not ready");
      return actor.subscribeNewsletter(email);
    },
  });
}
