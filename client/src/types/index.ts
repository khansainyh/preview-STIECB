export type UserRole = 'CAMABA' | 'SUPER_ADMIN' | 'CONTENT_ADMIN' | 'VERIFIER_ADMIN';

export type PmbStatus =
  | 'DRAFT'
  | 'PENDING_VERIFICATION'
  | 'NEEDS_REVISION'
  | 'VERIFIED'
  | 'ACCEPTED'
  | 'REJECTED';

export type DocType = 'PHOTO' | 'ID_CARD' | 'DIPLOMA_OR_GRADE' | 'PAYMENT_PROOF' | 'OTHER';

export interface User {
  id: number;
  fullName: string;
  email: string;
  phoneWa?: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt?: string;
}

export interface StudyProgram {
  id: number;
  code: string;
  name: string;
  slug: string;
  degreeLevel: 'D3' | 'S1' | 'S2';
  accreditation: string;
  shortDescription: string;
  competencies?: string[];
  curriculumSummary: string[];
  careerProspects: string[];
  isOpenPmb: boolean;
  displayOrder: number;
  tuitionEstimate?: string;
  statusNotice?: string;
}

export interface PmbDocument {
  id: number;
  applicationId: number;
  docType: DocType;
  label: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  verificationStatus: 'PENDING' | 'APPROVED' | 'REJECTED';
  reviewNote?: string;
  uploadedAt: string;
  previewUrl?: string;
}

export interface PmbStatusLog {
  id: number;
  oldStatus: PmbStatus | null;
  newStatus: PmbStatus;
  note: string;
  changedByName: string;
  createdAt: string;
}

export interface PmbApplication {
  id: number;
  registrationNumber: string | null;
  userId: number;
  applicantName: string;
  applicantEmail: string;
  applicantWa: string;
  choice1ProgramId: number | null;
  choice2ProgramId: number | null;
  admissionTrack: string | null;
  nik: string;
  birthPlace: string;
  birthDate: string;
  gender: 'L' | 'P' | '';
  address: string;
  city: string;
  province: string;
  originSchool: string;
  graduationYear: string;
  parentName: string;
  parentPhone: string;
  status: PmbStatus;
  adminNote: string | null;
  submittedAt: string | null;
  verifiedAt: string | null;
  documents: PmbDocument[];
  statusLogs: PmbStatusLog[];
}

export interface InterestLead {
  id: number;
  fullName: string;
  phoneWa: string;
  email: string;
  originSchool: string;
  graduationYear: string;
  programInterest: string;
  purpose: string;
  createdAt: string;
}

export type PostType = 'NEWS' | 'ANNOUNCEMENT' | 'EVENT';

export interface CmsPost {
  id: number;
  postType: PostType;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  eventDate?: string;
  eventLocation?: string;
  isPublished: boolean;
  publishedAt: string;
  authorName: string;
}

export interface CmsGallery {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
  takenAt: string;
}

export interface CmsDownload {
  id: number;
  title: string;
  category: string;
  description: string;
  fileSizeLabel: string;
  downloadCount: number;
  updatedAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  address: string;
  email: string;
  phoneWa: string;
  officeHours: string;
}

export interface Lecturer {
  id: number;
  name: string;
  role: string;
  expertise: string;
  education: string;
  photoUrl: string;
  bio: string;
}

export interface CampusFacility {
  id: number;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
}

export interface CampusPartner {
  id: number;
  name: string;
  sector: string;
  collaborationType: string;
}
