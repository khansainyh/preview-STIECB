import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ScrollReveal } from '../components/ScrollReveal';

export function KontakPage() {
  const { siteSettings, sendContactMessage } = useApp();
  const [form, setForm] = useState({
    senderName: '',
    senderEmail: '',
    senderPhone: '',
    subject: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendContactMessage(form);
    setSent(true);
    setForm({ senderName: '', senderEmail: '', senderPhone: '', subject: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      <div className="border-b border-hairline pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Hubungi Kami
        </p>
        <h1 className="mt-1 text-3xl font-bold text-primary sm:text-4xl">
          Kontak & Layanan Informasi Kampus
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <ScrollReveal className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-hairline bg-surface p-6 space-y-4">
            <h2 className="text-lg font-semibold text-primary">Informasi Resmi</h2>
            <div className="space-y-3 text-sm text-muted">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteSettings.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <span>{siteSettings.phoneWa} (WhatsApp Admisi)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>{siteSettings.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteSettings.officeHours}</span>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-hairline bg-surface p-6 text-center">
            <MapPin className="mx-auto h-8 w-8 text-primary/40" />
            <p className="mt-2 text-sm font-semibold text-primary">Lokasi Kampus Jakarta Timur</p>
            <p className="mt-1 text-xs text-muted">
              {siteSettings.address}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-hairline bg-white p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-lg font-semibold text-primary">Kirim Pesan / Pertanyaan Umum</h2>

            {sent && (
              <div className="flex items-center gap-2 rounded-lg bg-[#DCFCE7] p-3.5 text-sm font-medium text-[#15803D]">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Pesan Anda berhasil dikirim (simulasi). Tim admisi akan segera merespons.
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Nama Lengkap</label>
                <input
                  required
                  type="text"
                  value={form.senderName}
                  onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                  placeholder="Nama Anda"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Email</label>
                <input
                  required
                  type="email"
                  value={form.senderEmail}
                  onChange={(e) => setForm({ ...form, senderEmail: e.target.value })}
                  placeholder="email@contoh.com"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">No. WhatsApp</label>
                <input
                  type="text"
                  value={form.senderPhone}
                  onChange={(e) => setForm({ ...form, senderPhone: e.target.value })}
                  placeholder="0812..."
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-ink">Subjek</label>
                <input
                  required
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Pertanyaan Seputar PMB"
                  className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-ink">Pesan</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tuliskan pertanyaan Anda..."
                className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
            >
              <Send className="h-4 w-4" /> Kirim Pesan
            </button>
          </form>
        </ScrollReveal>
      </div>
    </div>
  );
}
