import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Handshake, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';

export function KemitraanPage() {
  const { partners } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Kolaborasi Strategis
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          Kerja Sama &amp; Kemitraan
        </h1>
        <p className="mt-2 max-w-3xl text-base text-muted">
          STIE Cendikia Bangsa membuka ruang kolaborasi bersama dunia usaha, industri, kantor akuntan publik, perbankan, dan asosiasi profesi untuk memperkuat kesiapan karier mahasiswa.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {partners.map((partner, idx) => (
          <ScrollReveal key={partner.id} delay={idx * 0.08}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              className="h-full rounded-xl border border-hairline bg-white p-6 space-y-3 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-beige px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                  {partner.sector}
                </span>
                <Handshake className="h-5 w-5 text-accent" />
              </div>
              <h2 className="text-lg font-bold text-primary">{partner.name}</h2>
              <p className="text-sm text-muted">
                <strong className="text-ink">Bentuk Kerja Sama:</strong> {partner.collaborationType}
              </p>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.1}>
        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-[#082854] p-8 text-white sm:flex-row sm:items-center">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FCB418]">
              <ShieldCheck className="h-4 w-4" /> Ajakan Kemitraan
            </div>
            <h2 className="text-2xl font-bold">Tertarik Bermitra dengan Kami?</h2>
            <p className="text-sm text-white/80">
              Kami terbuka untuk diskusi kerja sama magang mahasiswa, kuliah tamu praktisi, pelatihan bisnis digital, maupun riset terapan.
            </p>
          </div>
          <Link
            to="/kontak"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#FCB418] px-5 py-3 text-sm font-bold text-[#082854] hover:bg-[#E5A10D]"
          >
            Hubungi Kami <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>
    </div>
  );
}
