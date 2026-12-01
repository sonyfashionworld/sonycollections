import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BOUTIQUE_INFO, CATALOG_ITEMS } from '../data/catalog';

interface AppointmentSectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

interface SubmittedBooking {
  name: string;
  phone: string;
  category: string;
  date: string;
  notes: string;
  whatsappUrl: string;
  plainSummary: string;
}

export function AppointmentSection({
  selectedCategory,
  onCategoryChange,
}: AppointmentSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (selectedCategory && submitted) {
      setSubmitted(null);
    }
  }, [selectedCategory]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();

    if (!trimmedName || !trimmedPhone || !selectedCategory || !date) {
      setErrorMsg('Please fill in all required appointment fields.');
      return;
    }

    const messageText = [
      '*New Fitting Appointment — SONY Collections*',
      '',
      `*Name:* ${trimmedName}`,
      `*Phone:* ${trimmedPhone}`,
      `*Category:* ${selectedCategory}`,
      `*Preferred Date:* ${date}`,
      `*Notes:* ${trimmedNotes || 'None'}`,
    ].join('\n');

    const whatsappUrl = `https://wa.me/${BOUTIQUE_INFO.whatsappCountryCode}${BOUTIQUE_INFO.primaryPhone}?text=${encodeURIComponent(
      messageText
    )}`;

    const plainSummary = [
      'New Fitting Appointment — SONY Collections',
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `Category: ${selectedCategory}`,
      `Preferred Date: ${date}`,
      `Notes: ${trimmedNotes || 'None'}`,
    ].join('\n');

    setSubmitted({
      name: trimmedName,
      phone: trimmedPhone,
      category: selectedCategory,
      date,
      notes: trimmedNotes,
      whatsappUrl,
      plainSummary,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.plainSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="appointment"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F4F2EE] border-y border-[#E2DDD5]"
    >
      <div className="max-w-3xl mx-auto bg-white rounded-2xl sm:rounded-3xl border border-[#E2DDD5] shadow-[0_10px_30px_rgba(74,18,18,0.06)] p-6 sm:p-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4A1212] mb-3 text-balance">
            Book Your Fitting Appointment
          </h2>
          <p className="text-sm sm:text-base text-[#666666] leading-relaxed">
            Select your tailoring category and preferred date to prepare your WhatsApp fitting request for SONY Collections.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-[#6E1E1E]/30 bg-[#6E1E1E]/5 px-4 py-3 text-sm font-medium text-[#4A1212]"
          >
            {errorMsg}
          </div>
        )}

        {submitted ? (
          <div className="rounded-2xl border border-[#E2DDD5] bg-[#FDFBF7] p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#6E1E1E] mb-1">
                Appointment Request Ready
              </p>
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                Tap below to send via WhatsApp
              </h3>
              <p className="text-sm text-[#666666] mt-1">
                Works seamlessly on iOS, Android, and desktop browsers.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-[#E2DDD5] py-4">
              <div>
                <dt className="text-[#666666]">Name</dt>
                <dd className="font-semibold text-[#1A1A1A] mt-0.5">{submitted.name}</dd>
              </div>
              <div>
                <dt className="text-[#666666]">Phone</dt>
                <dd className="font-semibold text-[#1A1A1A] mt-0.5 tabular-nums">
                  {submitted.phone}
                </dd>
              </div>
              <div>
                <dt className="text-[#666666]">Category</dt>
                <dd className="font-semibold text-[#1A1A1A] mt-0.5">{submitted.category}</dd>
              </div>
              <div>
                <dt className="text-[#666666]">Preferred Date</dt>
                <dd className="font-semibold text-[#1A1A1A] mt-0.5 tabular-nums">
                  {submitted.date}
                </dd>
              </div>
              {submitted.notes && (
                <div className="sm:col-span-2">
                  <dt className="text-[#666666]">Custom Notes</dt>
                  <dd className="font-medium text-[#1A1A1A] mt-0.5">{submitted.notes}</dd>
                </div>
              )}
            </dl>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={submitted.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[48px] px-5 py-3 rounded-xl bg-[#6E1E1E] hover:bg-[#4A1212] text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-sm active:scale-[0.98] transition-all"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Send via WhatsApp</span>
                <ExternalLink className="w-4 h-4 opacity-80" aria-hidden="true" />
              </a>

              <a
                href={`tel:${BOUTIQUE_INFO.primaryPhone}`}
                className="min-h-[48px] px-5 py-3 rounded-xl bg-[#F7BE49] hover:bg-[#e5ab37] text-[#1A1A1A] font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {BOUTIQUE_INFO.primaryPhone}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-[#E2DDD5] bg-white text-sm font-semibold text-[#1A1A1A] hover:bg-[#F4F2EE] inline-flex items-center gap-2 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#6E1E1E]" aria-hidden="true" />
                    <span>Details Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Summary</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="min-h-[44px] px-4 py-2 text-sm font-semibold text-[#6E1E1E] hover:underline"
              >
                Edit Appointment Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="clientName" className="text-sm font-semibold text-[#1A1A1A]">
                Your Full Name *
              </label>
              <input
                id="clientName"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="min-h-[48px] px-4 py-3 rounded-xl border border-[#E2DDD5] bg-[#FDFBF7] text-base text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none focus:border-[#6E1E1E] focus:bg-white focus:ring-2 focus:ring-[#6E1E1E]/15 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="clientPhone" className="text-sm font-semibold text-[#1A1A1A]">
                Phone Number *
              </label>
              <input
                id="clientPhone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your mobile number"
                className="min-h-[48px] px-4 py-3 rounded-xl border border-[#E2DDD5] bg-[#FDFBF7] text-base text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none focus:border-[#6E1E1E] focus:bg-white focus:ring-2 focus:ring-[#6E1E1E]/15 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="serviceCategory" className="text-sm font-semibold text-[#1A1A1A]">
                Select Tailoring Category *
              </label>
              <select
                id="serviceCategory"
                required
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="min-h-[48px] px-4 py-3 rounded-xl border border-[#E2DDD5] bg-[#FDFBF7] text-base text-[#1A1A1A] focus:outline-none focus:border-[#6E1E1E] focus:bg-white focus:ring-2 focus:ring-[#6E1E1E]/15 transition-all"
              >
                <option value="">-- Choose Category --</option>
                {CATALOG_ITEMS.map((item) => (
                  <option key={item.id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="appointmentDate" className="text-sm font-semibold text-[#1A1A1A]">
                Preferred Fitting Date *
              </label>
              <input
                id="appointmentDate"
                type="date"
                required
                min={todayIso}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="min-h-[48px] px-4 py-3 rounded-xl border border-[#E2DDD5] bg-[#FDFBF7] text-base text-[#1A1A1A] focus:outline-none focus:border-[#6E1E1E] focus:bg-white focus:ring-2 focus:ring-[#6E1E1E]/15 transition-all"
              />
            </div>

            <div className="flex flex-col gap-2 md:col-span-2">
              <label htmlFor="clientNotes" className="text-sm font-semibold text-[#1A1A1A]">
                Custom Design Notes / Measurements Details
              </label>
              <textarea
                id="clientNotes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention any specific design preferences, urgent delivery requests, or measurements..."
                className="px-4 py-3 rounded-xl border border-[#E2DDD5] bg-[#FDFBF7] text-base text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none focus:border-[#6E1E1E] focus:bg-white focus:ring-2 focus:ring-[#6E1E1E]/15 transition-all"
              />
            </div>

            <div className="md:col-span-2 pt-1">
              <button
                type="submit"
                className="w-full min-h-[52px] px-6 py-3.5 rounded-xl bg-[#6E1E1E] hover:bg-[#4A1212] text-white font-bold text-base flex items-center justify-center gap-2.5 shadow-[0_8px_20px_rgba(110,30,30,0.2)] active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7BE49]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Confirm &amp; Prepare WhatsApp Booking</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
