export interface Experience {
  company: string;
  title: string;
  dateRange: string;
  description: string;
}

export interface Education {
  school: string;
  degree: string;
  fieldOfStudy: string;
  dateRange: string;
}

export interface Profile {
  fullName: string;
  headline: string;
  profilePicBase64: string;
  experiences: Experience[];
  education: Education[];
}
