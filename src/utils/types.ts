export interface Address {
  type: "Permanent" | "Temporary";
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

export interface Address {
  type: "Permanent" | "Temporary";
  city?: string;
  state?: string;
  country?: string;
}

export type Persona = {
  personaId: string;
  personaName: string;
  userId: string;
  username?: string;
  personaImage?: string;
  personaDescription: string;
  personaSummary: string;
  addresses?: Address[];
  education?: {
    degree: string;
    institution?: string;
    graduationYear?: string;
    fieldOfStudy?: string;
  }[];
  workExperience?: {
    company?: string;
    position: string;
    startDate?: string;
    endDate?: string;
    highlights?: string[];
  }[];
  projects?: {
    name: string;
    description?: string;
    technologies?: string[];
    link?: string;
  }[];

  skills?: string[];
  interests?: string[];
  hobbies?: string[];
  languages?: string[];

  gender?: "Male" | "Female" | "Other" | "Prefer not to say";
  nationality?: string;

  socialProfiles?: {
    platform: "LinkedIn" | "GitHub" | "Twitter" | "Portfolio" | "Other";
    handle?: string;
    url?: string;
  }[];

  preferences?: {
    preferredLanguage?: string;
    tone?: "formal" | "friendly" | "professional" | "concise";
    autofillMode?: "strict" | "smart" | "creative";
    defaultAddressType?: "Permanent" | "Temporary";
  };
};
