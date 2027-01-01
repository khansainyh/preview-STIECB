import React, { createContext, useContext, useState } from 'react';
import {
  demoUsers,
  initialApplications,
  initialDownloads,
  initialFacilities,
  initialGalleries,
  initialLeads,
  initialLecturers,
  initialPartners,
  initialPosts,
  initialSiteSettings,
  initialStudyPrograms,
} from '../data/mockData';
import type {
  CampusFacility,
  CampusPartner,
  CmsDownload,
  CmsGallery,
  CmsPost,
  DocType,
  InterestLead,
  Lecturer,
  PmbApplication,
  PmbDocument,
  PmbStatus,
  SiteSettings,
  StudyProgram,
  User,
} from '../types';

export interface ContactMessage {
  id: number;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface AppContextValue {
  currentUser: User | null;
  loginAsDemo: (email: string) => { ok: boolean; error?: string; user?: User };
  registerCamaba: (data: {
    fullName: string;
    email: string;
    phoneWa: string;
  }) => { ok: boolean; error?: string; user?: User };
  logout: () => void;

  siteSettings: SiteSettings;
  updateSiteSettings: (next: Partial<SiteSettings>) => void;

  studyPrograms: StudyProgram[];
  toggleProgramPmb: (id: number) => void;
  addStudyProgram: (program: Omit<StudyProgram, 'id' | 'displayOrder'>) => void;

  lecturers: Lecturer[];
  facilities: CampusFacility[];
  partners: CampusPartner[];

  posts: CmsPost[];
  addPost: (post: Omit<CmsPost, 'id' | 'publishedAt' | 'authorName'>) => void;
  togglePostPublish: (id: number) => void;
  deletePost: (id: number) => void;

  galleries: CmsGallery[];
  downloads: CmsDownload[];
  incrementDownload: (id: number) => void;

  applications: PmbApplication[];
  myApplication: PmbApplication | undefined;
  updateMyBiodata: (patch: Partial<PmbApplication>) => void;
  uploadMyDocument: (docType: DocType, label: string, file: File) => void;
  submitMyApplication: () => void;
  updateApplicationStatus: (
    applicationId: number,
    newStatus: PmbStatus,
    note: string
  ) => void;

  leads: InterestLead[];
  submitInterestLead: (lead: Omit<InterestLead, 'id' | 'createdAt'>) => void;

  contactMessages: ContactMessage[];
  sendContactMessage: (msg: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(demoUsers);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(initialSiteSettings);
  const [studyPrograms, setStudyPrograms] = useState<StudyProgram[]>(initialStudyPrograms);
  const [lecturers] = useState<Lecturer[]>(initialLecturers);
  const [facilities] = useState<CampusFacility[]>(initialFacilities);
  const [partners] = useState<CampusPartner[]>(initialPartners);
  const [posts, setPosts] = useState<CmsPost[]>(initialPosts);
  const [galleries] = useState<CmsGallery[]>(initialGalleries);
  const [downloads, setDownloads] = useState<CmsDownload[]>(initialDownloads);
  const [applications, setApplications] = useState<PmbApplication[]>(initialApplications);
  const [leads, setLeads] = useState<InterestLead[]>(initialLeads);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>([]);

  const loginAsDemo = (email: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!found) {
      return { ok: false, error: 'Email tidak ditemukan. Gunakan salah satu akun demo atau daftar akun baru.' };
    }
    setCurrentUser(found);
    return { ok: true, user: found };
  };

  const registerCamaba = (data: { fullName: string; email: string; phoneWa: string }) => {
    const exists = users.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'Email sudah terdaftar. Silakan masuk menggunakan akun tersebut.' };
    }
    const newUserId = Date.now();
    const newUser: User = {
      id: newUserId,
      fullName: data.fullName.trim(),
      email: data.email.trim(),
      phoneWa: data.phoneWa.trim(),
      role: 'CAMABA',
      isActive: true,
      lastLoginAt: new Date().toISOString(),
    };
    const newApp: PmbApplication = {
      id: Date.now() + 1,
      registrationNumber: null,
      userId: newUserId,
      applicantName: newUser.fullName,
      applicantEmail: newUser.email,
      applicantWa: newUser.phoneWa || '',
      choice1ProgramId: studyPrograms[0]?.id ?? null,
      choice2ProgramId: null,
      admissionTrack: 'Jalur Reguler',
      nik: '',
      birthPlace: '',
      birthDate: '',
      gender: '',
      address: '',
      city: '',
      province: '',
      originSchool: '',
      graduationYear: '2026',
      parentName: '',
      parentPhone: '',
      status: 'DRAFT',
      adminNote: null,
      submittedAt: null,
      verifiedAt: null,
      documents: [],
      statusLogs: [
        {
          id: Date.now(),
          oldStatus: null,
          newStatus: 'DRAFT',
          note: 'Akun calon mahasiswa baru berhasil dibuat.',
          changedByName: 'Sistem',
          createdAt: new Date().toISOString(),
        },
      ],
    };
    setUsers((prev) => [...prev, newUser]);
    setApplications((prev) => [newApp, ...prev]);
    setCurrentUser(newUser);
    return { ok: true, user: newUser };
  };

  const logout = () => setCurrentUser(null);

  const updateSiteSettings = (next: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...next }));
  };

  const toggleProgramPmb = (id: number) => {
    setStudyPrograms((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isOpenPmb: !p.isOpenPmb } : p))
    );
  };

  const addStudyProgram = (program: Omit<StudyProgram, 'id' | 'displayOrder'>) => {
    setStudyPrograms((prev) => [
      ...prev,
      { ...program, id: Date.now(), displayOrder: prev.length + 1 },
    ]);
  };

  const addPost = (post: Omit<CmsPost, 'id' | 'publishedAt' | 'authorName'>) => {
    setPosts((prev) => [
      {
        ...post,
        id: Date.now(),
        publishedAt: new Date().toISOString(),
        authorName: currentUser?.fullName || 'Admin Konten',
      },
      ...prev,
    ]);
  };

  const togglePostPublish = (id: number) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPublished: !p.isPublished } : p))
    );
  };

  const deletePost = (id: number) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  const incrementDownload = (id: number) => {
    setDownloads((prev) =>
      prev.map((d) => (d.id === id ? { ...d, downloadCount: d.downloadCount + 1 } : d))
    );
  };

  const myApplication = currentUser
    ? applications.find((a) => a.userId === currentUser.id)
    : undefined;

  const updateMyBiodata = (patch: Partial<PmbApplication>) => {
    if (!currentUser) return;
    setApplications((prev) =>
      prev.map((app) => (app.userId === currentUser.id ? { ...app, ...patch } : app))
    );
  };

  const uploadMyDocument = (docType: DocType, label: string, file: File) => {
    if (!currentUser) return;
    const previewUrl = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined;
    setApplications((prev) =>
      prev.map((app) => {
        if (app.userId !== currentUser.id) return app;
        const filtered = app.documents.filter((d) => d.docType !== docType);
        const newDoc: PmbDocument = {
          id: Date.now(),
          applicationId: app.id,
          docType,
          label,
          fileName: file.name,
          mimeType: file.type || 'application/pdf',
          fileSize: file.size,
          verificationStatus: 'PENDING',
          uploadedAt: new Date().toISOString(),
          previewUrl,
        };
        return { ...app, documents: [...filtered, newDoc] };
      })
    );
  };

  const submitMyApplication = () => {
    if (!currentUser) return;
    setApplications((prev) =>
      prev.map((app) => {
        if (app.userId !== currentUser.id) return app;
        const regNo =
          app.registrationNumber ||
          `PMB-2027-${String(app.id).slice(-4).padStart(4, '0')}`;
        return {
          ...app,
          registrationNumber: regNo,
          status: 'PENDING_VERIFICATION',
          submittedAt: new Date().toISOString(),
          statusLogs: [
            ...app.statusLogs,
            {
              id: Date.now(),
              oldStatus: app.status,
              newStatus: 'PENDING_VERIFICATION',
              note: 'Berkas pendaftaran diajukan untuk verifikasi admin.',
              changedByName: currentUser.fullName,
              createdAt: new Date().toISOString(),
            },
          ],
        };
      })
    );
  };

  const updateApplicationStatus = (
    applicationId: number,
    newStatus: PmbStatus,
    note: string
  ) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id !== applicationId) return app;
        const regNo =
          app.registrationNumber ||
          (newStatus === 'VERIFIED' || newStatus === 'ACCEPTED'
            ? `PMB-2027-${String(app.id).padStart(4, '0')}`
            : null);
        return {
          ...app,
          registrationNumber: regNo,
          status: newStatus,
          adminNote: note || app.adminNote,
          verifiedAt:
            newStatus === 'VERIFIED' || newStatus === 'ACCEPTED'
              ? new Date().toISOString()
              : app.verifiedAt,
          statusLogs: [
            ...app.statusLogs,
            {
              id: Date.now(),
              oldStatus: app.status,
              newStatus,
              note: note || `Status diubah menjadi ${newStatus}`,
              changedByName: currentUser?.fullName || 'Admin Verifikasi',
              createdAt: new Date().toISOString(),
            },
          ],
        };
      })
    );
  };

  const submitInterestLead = (lead: Omit<InterestLead, 'id' | 'createdAt'>) => {
    setLeads((prev) => [
      { ...lead, id: Date.now(), createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  const sendContactMessage = (msg: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    setContactMessages((prev) => [
      { ...msg, id: Date.now(), createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        loginAsDemo,
        registerCamaba,
        logout,
        siteSettings,
        updateSiteSettings,
        studyPrograms,
        toggleProgramPmb,
        addStudyProgram,
        lecturers,
        facilities,
        partners,
        posts,
        addPost,
        togglePostPublish,
        deletePost,
        galleries,
        downloads,
        incrementDownload,
        applications,
        myApplication,
        updateMyBiodata,
        uploadMyDocument,
        submitMyApplication,
        updateApplicationStatus,
        leads,
        submitInterestLead,
        contactMessages,
        sendContactMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
