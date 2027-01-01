import { motion } from 'framer-motion';
import { Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';

export function FasilitasPage() {
  const { facilities } = useApp();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Sarana &amp; Prasarana
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          Fasilitas Kampus
        </h1>
        <p className="mt-2 max-w-2xl text-base text-muted">
          Lingkungan belajar yang nyaman dan didukung sarana praktikum untuk menunjang kompetensi Akuntansi, Bisnis Digital, serta Kewirausahaan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {facilities.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 0.08}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22 }}
              className="h-full overflow-hidden rounded-xl border border-hairline bg-white transition-shadow hover:shadow-md"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-6 space-y-2">
                <span className="inline-block rounded bg-beige px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                  {item.category}
                </span>
                <h2 className="text-lg font-bold text-primary">{item.name}</h2>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.1}>
        <div className="rounded-xl border border-hairline bg-beige-soft p-6 flex items-start gap-3">
          <Building2 className="h-5 w-5 shrink-0 text-primary mt-0.5" />
          <p className="text-xs leading-relaxed text-muted">
            Dokumentasi foto fasilitas resmi STIE Cendikia Bangsa akan diperbarui secara bertahap seiring penyerahan aset visual dari pihak kampus.
          </p>
        </div>
      </ScrollReveal>
    </div>
  );
}
