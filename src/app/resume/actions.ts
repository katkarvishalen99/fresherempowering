"use server";

import { enhanceResume } from "@/ai/flows/resume-enhancement";

type FormState = {
  enhancedResumeText: string;
  error: string | null;
};

export async function enhanceResumeAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const resumeText = formData.get("resumeText") as string;

  if (!resumeText || resumeText.trim().length < 50) {
    return {
      enhancedResumeText: "",
      error: "Please provide a resume with at least 50 characters.",
    };
  }

  try {
    const result = await enhanceResume({ resumeText });
    return {
      enhancedResumeText: result.enhancedResumeText,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      enhancedResumeText: "",
      error: "An error occurred while enhancing the resume. Please try again.",
    };
  }
}
