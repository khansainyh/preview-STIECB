import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Download,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';
import type { CmsPost } from '../types';

type InfoSection = 'berita' | 'pengumuman' | 'agenda' | 'galeri' | 'unduhan';

const SECTION_META: Record<InfoSection, { title: string; subtitle: string }> = {
  berita: {
    title: 'Berita Kampus',
    subtitle: 'Liputan kegiatan akademik, kerja sama industri, dan prestasi mahasiswa.',
  },
  pengumuman: {
    title: 'Pengumuman Resmi',
    subtitle: 'Informasi resmi terkait jadwal PMB, layanan akademik, dan edaran kampus.',
  },
  agenda: {
    title: 'Agenda Kegiatan',
    subtitle: 'Jadwal seminar nasional, open campus, dan kegiatan kemahasiswaan mendatang.',
  },
  galeri: {
    title: 'Galeri Kampus',
    subtitle: 'Dokumentasi foto fasilitas, perkuliahan, wisuda, dan kegiatan mahasiswa.',
  },
  unduhan: {
    title: 'Pusat Unduhan & Brosur',
    subtitle: 'Unduh brosur PMB resmi, panduan pendaftaran, kalender akademik, dan formulir.',
  },
};

export function InformasiPage() {
  const { section } = useParams<{ section?: string }>();
  const [searchParams] = useSearchParams();
  const { posts, galleries, downloads, incrementDownload } = useApp();

  const currentSection: InfoSection =
    section === 'pengumuman' ||
    section === 'agenda' ||
    section === 'galeri' ||
    section === 'unduhan'
      ? section
      : 'berita';

  const meta = SECTION_META[currentSection];
  const [query, setQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<CmsPost | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  useEffect(() => {
    const postSlug = searchParams.get('post');
    if (postSlug) {
      const found = posts.find((p) => p.slug === postSlug);
      if (found) setSelectedPost(found);
    } else {
      setSelectedPost(null);
    }
  }, [searchParams, posts, currentSection]);

  const publishedPosts = posts.filter((p) => p.isPublished);
  const filteredPosts = publishedPosts.filter((p) => {
    const typeMatch =
      (currentSection === 'berita' && p.postType === 'NEWS') ||
      (currentSection === 'pengumuman' && p.postType === 'ANNOUNCEMENT') ||
      (currentSection === 'agenda' && p.postType === 'EVENT');
    if (!typeMatch) return false;
    if (!query.trim()) return true;
    return (
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase())
    );
  });

  const handleDownload = (id: number, title: string) => {
    incrementDownload(id);
    setDownloadNotice(`Simulasi unduhan dimulai: "${title}"`);
    setTimeout(() => setDownloadNotice(null), 3500);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
            Kanal Informasi
          </p>
          <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
            {meta.title}
          </h1>
          <p className="mt-2 text-base text-muted">{meta.subtitle}</p>
        </div>

        {(currentSection === 'berita' ||
          currentSection === 'pengumuman' ||
          currentSection === 'agenda') && (
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Cari ${meta.title.toLowerCase()}...`}
              className="w-full rounded-lg border border-hairline bg-white py-2.5 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Quick cross-links between separate Informasi pages */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: 'berita', label: 'Berita Kampus', to: '/informasi/berita' },
            { key: 'pengumuman', label: 'Pengumuman', to: '/informasi/pengumuman' },
            { key: 'agenda', label: 'Agenda', to: '/informasi/agenda' },
            { key: 'galeri', label: 'Galeri', to: '/informasi/galeri' },
            { key: 'unduhan', label: 'Pusat Unduhan', to: '/informasi/unduhan' },
          ] as const
        ).map((item) => (
          <Link
            key={item.key}
            to={item.to}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              currentSection === item.key
                ? 'bg-primary text-white'
                : 'border border-hairline bg-white text-muted hover:bg-surface hover:text-primary'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {downloadNotice && (
        <div className="rounded-lg border border-[#15803D]/30 bg-[#DCFCE7] px-4 py-3 text-sm font-medium text-[#15803D]">
          {downloadNotice}
        </div>
      )}

      {/* Berita / Pengumuman / Agenda */}
      {(currentSection === 'berita' ||
        currentSection === 'pengumuman' ||
        currentSection === 'agenda') && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-muted">
              Belum ada konten yang sesuai dengan pencarian Anda.
            </p>
          ) : (
            filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.26, delay: idx * 0.05, ease: 'easeOut' }}
                whileHover={{ y: -3 }}
                onClick={() => setSelectedPost(post)}
                className="cursor-pointer overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md flex flex-col"
              >
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-medium text-accent">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.postType === 'EVENT' && post.eventDate
                        ? `Agenda: ${new Date(post.eventDate).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}`
                        : new Date(post.publishedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                          })}
                    </p>
                    <h2 className="mt-1.5 text-base font-bold text-primary line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-sm text-muted line-clamp-3">{post.excerpt}</p>
                  </div>

                  {post.eventLocation && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                      <span className="truncate">{post.eventLocation}</span>
                    </p>
                  )}
                </div>
              </motion.article>
            ))
          )}
        </div>
      )}

      {/* Galeri */}
      {currentSection === 'galeri' && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {galleries.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.22 }}
                className="h-full overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4">
                  <span className="rounded bg-surface px-2 py-0.5 text-[11px] font-semibold text-primary">
                    {item.category}
                  </span>
                  <h2 className="mt-2 text-sm font-bold text-primary">{item.title}</h2>
                  <p className="mt-1 text-xs text-muted">{item.caption}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      )}

      {/* Pusat Unduhan */}
      {currentSection === 'unduhan' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {downloads.map((doc, idx) => (
            <ScrollReveal key={doc.id} delay={idx * 0.07}>
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22 }}
                className="flex h-full items-start justify-between gap-4 rounded-xl border border-hairline bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div className="space-y-1">
                  <span className="rounded bg-surface px-2 py-0.5 text-[11px] font-semibold text-primary">
                    {doc.category}
                  </span>
                  <h2 className="text-base font-bold text-primary">{doc.title}</h2>
                  <p className="text-xs leading-relaxed text-muted">{doc.description}</p>
                  <p className="pt-1 text-xs font-medium text-muted">
                    {doc.fileSizeLabel} • Diunduh {doc.downloadCount} kali
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownload(doc.id, doc.title)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
                >
                  <Download className="h-3.5 w-3.5" /> Unduh
                </button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      )}

      {/* Modal Detail Artikel */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl"
            >
            <div className="relative">
              <img
                src={selectedPost.coverImageUrl}
                alt={selectedPost.title}
                className="h-56 w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-ink shadow hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span className="rounded bg-surface px-2.5 py-1 font-semibold text-primary">
                  {selectedPost.postType}
                </span>
                <span>•</span>
                <span>
                  {new Date(selectedPost.publishedAt).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <span>•</span>
                <span>Oleh {selectedPost.authorName}</span>
              </div>
              <h2 className="text-2xl font-bold text-primary">{selectedPost.title}</h2>
              {selectedPost.eventLocation && (
                <p className="flex items-center gap-1.5 text-sm font-medium text-accent">
                  <MapPin className="h-4 w-4" /> {selectedPost.eventLocation}
                </p>
              )}
              <div className="space-y-3 whitespace-pre-line text-sm leading-relaxed text-ink">
                {selectedPost.content}
              </div>
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
