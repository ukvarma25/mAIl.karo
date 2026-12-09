export type PageId = "home" | "generator" | "rewrite" | "about";

export type EmailPurpose =
  | "Job Application"
  | "Leave Request"
  | "Meeting Request"
  | "Follow-up"
  | "Thank You"
  | "Complaint"
  | "College Request"
  | "Internship Request"
  | "Resignation"
  | "Other";

export type EmailTone =
  | "Professional"
  | "Formal"
  | "Friendly"
  | "Polite"
  | "Persuasive"
  | "Apologetic";

export type EmailLength = "Short" | "Medium" | "Detailed";

export type EmailLanguage =
  | "English (US)"
  | "English (UK)"
  | "Hindi"
  | "Spanish"
  | "French"
  | "German";

export type RewriteMode =
  | "Improve Writing"
  | "Fix Grammar"
  | "Make Professional"
  | "Shorten"
  | "Expand";

export const EMAIL_PURPOSES: EmailPurpose[] = [
  "Job Application",
  "Leave Request",
  "Meeting Request",
  "Follow-up",
  "Thank You",
  "Complaint",
  "College Request",
  "Internship Request",
  "Resignation",
  "Other",
];

export const EMAIL_TONES: EmailTone[] = [
  "Professional",
  "Formal",
  "Friendly",
  "Polite",
  "Persuasive",
  "Apologetic",
];

export const EMAIL_LENGTHS: EmailLength[] = ["Short", "Medium", "Detailed"];

export const EMAIL_LANGUAGES: EmailLanguage[] = [
  "English (US)",
  "English (UK)",
  "Hindi",
  "Spanish",
  "French",
  "German",
];

export const REWRITE_MODES: RewriteMode[] = [
  "Improve Writing",
  "Fix Grammar",
  "Make Professional",
  "Shorten",
  "Expand",
];
