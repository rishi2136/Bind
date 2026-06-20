import { Types } from "mongoose";

export interface IJobPost {
  title: string;
  company: string;
  description: string;
  location: string;
  employmentType:
    | "full-time"
    | "part-time"
    | "contract"
    | "internship"
    | "freelance";

  experienceLevel:
    | "entry"
    | "junior"
    | "mid"
    | "senior"
    | "lead";

  salaryMin: number;
  salaryMax: number;
  skills: string[];
  isRemote: boolean;
  status: "draft" | "active" | "closed";
  createdBy: Types.ObjectId;

  createdAt: Date;
  updatedAt: Date;
}