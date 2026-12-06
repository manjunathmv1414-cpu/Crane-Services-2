import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Paperclip,
  Trash2,
} from 'lucide-react';
import { SERVICES } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';

interface ProjectRequirementStudioProps {
  standalone?: boolean;
}

interface FormState {
  requirement: string;
  materialType: string;
  approxLoad: string;
  location: string;
  siteAccess: string;
  expectedDate: string;
  additionalRequirements: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  notes: string;
  consent: boolean;
}

interface UploadedDoc {
  name: string;
  sizeLabel: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const ProjectRequirementStudio: React.FC<ProjectRequirementStudioProps> = ({
  standalone = false,
}) => {
  const { preselectedService, setPreselectedService } = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attachments, setAttachments] = useState<UploadedDoc[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [form, setForm] = useState<FormState>({
    requirement: preselectedService || '',
    materialType: '',
    approxLoad: '',
    location: '',
    siteAccess: '',
    expectedDate: '',
    additionalRequirements: '',
    name: '',
    company: '',
    phone: '',
    email: '',
    notes: '',
    consent: false,
  });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, requirement: preselectedService }));
    }
  }, [preselectedService]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStep1 = (): boolean => {
    if (!form.requirement) {
      setErrors({ requirement: 'Please select a lifting requirement to continue.' });
      return false;
    }
    setErrors({});
    return true;
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.materialType.trim()) {
      nextErrors.materialType = 'Specify the machinery or material to be lifted.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Provide the project site city or location.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep3 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.phone.trim()) {
      nextErrors.phone = 'Contact phone number is required.';
    } else if (form.phone.replace(/[^0-9+]/g, '').length < 7) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Business email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.consent) {
      nextErrors.consent = 'Please confirm privacy consent before submitting.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const handleFilesAdded = (files: FileList | null) => {
    if (!files) return;
    const added: UploadedDoc[] = Array.from(files).map((f) => ({
      name: f.name,
      sizeLabel: formatBytes(f.size),
    }));
    setAttachments((prev) => [...prev, ...added].slice(0, 6));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;
    const refCode = `SHL-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    setPreselectedService('');
  };

  const resetStudio = () => {
    setSubmittedRef(null);
    setStep(1);
    setAttachments([]);
    setErrors({});
    setForm({
      requirement: '',
      materialType: '',
      approxLoad: '',
      location: '',
      siteAccess: '',
      expectedDate: '',
      additionalRequirements: '',
      name: '',
      company: '',
      phone: '',
      email: '',
      notes: '',
      consent: false,
    });
  };

  const stepsMeta = [
    { num: 1 as const, label: '01. Select Requirement' },
    { num: 2 as const, label: '02. Project Information' },
    { num: 3 as const, label: '03. Contact & Files' },
  ];

  const progressPct = step === 1 ? 33.3 : step === 2 ? 66.6 : 100;

  return (
    <section
      id="project-requirement-studio"
      className={`${
        standalone ? 'py-12 lg:py-16' : 'py-20 lg:py-28'
      } bg-[#F1EEF0] bg-engineering-grid-light border-y border-[#5B3758]/10`}
    >
      <div className="max-w-[1160px] mx-auto px-6 sm:px-10">
        {!standalone && (
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
              11. Project Requirement Studio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
              Let&apos;s find the right lifting solution.
            </h2>
            <p className="text-sm sm:text-base text-[#29242A]/80 leading-relaxed">
              Share your lifting objective, approximate load details, and site conditions in three
              structured steps so our team can prepare a practical assessment.
            </p>
          </div>
        )}

        <div className="bg-[#FFF9F5] border border-[#5B3758]/20 shadow-sm">
          {/* Progress Bar & Step Indicators */}
          <div className="border-b border-[#5B3758]/15 p-6 sm:p-8 bg-[#FFF9F5]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                {stepsMeta.map((s) => {
                  const isCurrent = step === s.num && !submittedRef;
                  const isCompleted = step > s.num || Boolean(submittedRef);
                  return (
                    <button
                      key={s.num}
                      type="button"
                      disabled={Boolean(submittedRef) || (s.num > step && !form.requirement)}
                      onClick={() => {
                        if (!submittedRef && s.num < step) setStep(s.num);
                      }}
                      className={`text-left font-mono text-xs transition-colors ${
                        isCurrent
                          ? 'text-[#B64C6D] font-semibold'
                          : isCompleted
                          ? 'text-[#5B3758] cursor-pointer hover:text-[#B64C6D]'
                          : 'text-[#29242A]/45 cursor-not-allowed'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono text-xs text-[#5B3758] tabular-nums">
                {submittedRef ? 'Enquiry Logged' : `Step 0${step} / 03`}
              </span>
            </div>

            {/* Sage Green Progress Track */}
            <div className="h-1.5 w-full bg-[#E9DDD7] overflow-hidden">
              <div
                className="h-full bg-[#94C9A4] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${submittedRef ? 1 : progressPct / 100})` }}
              />
            </div>
          </div>

          {/* Confirmation State */}
          {submittedRef ? (
            <div className="p-8 sm:p-12 space-y-8">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-9 h-9 text-[#6EA880] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-mono text-xs text-[#B64C6D] tabular-nums">
                    Reference ID: {submittedRef}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#5B3758]">
                    Your project enquiry has been received.
                  </h3>
                  <p className="text-sm sm:text-base text-[#29242A]/80 max-w-2xl leading-relaxed">
                    Thank you, {form.name}. Our lifting coordination team will review your project
                    brief and contact you at <span className="font-medium text-[#5B3758]">{form.email}</span> or{' '}
                    <span className="font-mono text-xs text-[#5B3758] tabular-nums">{form.phone}</span> to discuss equipment requirements and scheduling.
                  </p>
                </div>
              </div>

              <div className="bg-[#EAF3EB] border border-[#94C9A4]/50 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-sm">
                <div>
                  <span className="block font-mono text-[11px] text-[#5B3758]/75 mb-1">
                    Selected Service
                  </span>
                  <span className="font-medium text-[#29242A]">{form.requirement}</span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-[#5B3758]/75 mb-1">
                    Machinery / Material
                  </span>
                  <span className="font-medium text-[#29242A]">{form.materialType}</span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-[#5B3758]/75 mb-1">
                    Project Location
                  </span>
                  <span className="font-medium text-[#29242A]">{form.location}</span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] text-[#5B3758]/75 mb-1">
                    Attached Files
                  </span>
                  <span className="font-medium text-[#29242A]">
                    {attachments.length > 0 ? `${attachments.length} file(s) attached` : 'None attached'}
                  </span>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={resetStudio}
                  className="px-5 py-3 border border-[#5B3758] text-[#5B3758] hover:bg-[#5B3758] hover:text-[#FFF9F5] font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  Submit Another Project Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-10">
              {/* STEP 01: SELECT YOUR REQUIREMENT */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#5B3758] mb-1">
                      Step 01 — Select Your Requirement
                    </h3>
                    <p className="text-sm text-[#29242A]/75">
                      Choose the primary heavy lifting service that best reflects your upcoming work.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {SERVICES.map((service) => {
                      const selected = form.requirement === service.title;
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => updateField('requirement', service.title)}
                          aria-pressed={selected}
                          className={`text-left p-4 sm:p-5 border transition-all duration-150 cursor-pointer flex flex-col justify-between min-h-[124px] ${
                            selected
                              ? 'bg-[#B64C6D] text-[#FFF9F5] border-[#5B3758]'
                              : 'bg-white text-[#29242A] border-[#5B3758]/18 hover:border-[#B64C6D]'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                selected ? 'text-[#94C9A4]' : 'text-[#B64C6D]'
                              }`}
                            >
                              {service.number}
                            </span>
                            <span
                              className={`w-4 h-4 border flex items-center justify-center text-[10px] ${
                                selected
                                  ? 'border-[#94C9A4] bg-[#94C9A4] text-[#29242A]'
                                  : 'border-[#5B3758]/30'
                              }`}
                              aria-hidden="true"
                            >
                              {selected ? '✓' : ''}
                            </span>
                          </div>
                          <span className="font-display text-sm font-semibold leading-snug">
                            {service.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {errors.requirement && (
                    <p role="alert" className="text-sm font-medium text-[#B64C6D]">
                      {errors.requirement}
                    </p>
                  )}

                  <div className="pt-4 border-t border-[#5B3758]/12 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Continue to Project Information</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 02: PROJECT INFORMATION */}
              {step === 2 && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#5B3758] mb-1">
                        Step 02 — Project Information
                      </h3>
                      <p className="text-sm text-[#29242A]/75">
                        Selected focus: <span className="font-semibold text-[#B64C6D]">{form.requirement}</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="prs-material" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Type of Machinery or Material *
                      </label>
                      <input
                        id="prs-material"
                        type="text"
                        value={form.materialType}
                        onChange={(e) => updateField('materialType', e.target.value)}
                        placeholder="e.g., Structural steel trusses, CNC press, industrial chiller"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] placeholder:text-[#29242A]/40 focus:border-[#B64C6D] focus:outline-none"
                      />
                      {errors.materialType && (
                        <p role="alert" className="mt-1 text-xs text-[#B64C6D]">{errors.materialType}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prs-load" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Approximate Load Information
                      </label>
                      <input
                        id="prs-load"
                        type="text"
                        value={form.approxLoad}
                        onChange={(e) => updateField('approxLoad', e.target.value)}
                        placeholder="Approximate weight, dimensions, or reach distance if known"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] placeholder:text-[#29242A]/40 focus:border-[#B64C6D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="prs-location" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Project Location *
                      </label>
                      <input
                        id="prs-location"
                        type="text"
                        value={form.location}
                        onChange={(e) => updateField('location', e.target.value)}
                        placeholder="Site address, industrial estate, or city"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] placeholder:text-[#29242A]/40 focus:border-[#B64C6D] focus:outline-none"
                      />
                      {errors.location && (
                        <p role="alert" className="mt-1 text-xs text-[#B64C6D]">{errors.location}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prs-date" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Expected Project Date
                      </label>
                      <input
                        id="prs-date"
                        type="date"
                        value={form.expectedDate}
                        onChange={(e) => updateField('expectedDate', e.target.value)}
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] focus:border-[#B64C6D] focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="prs-access" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Site Access Information
                      </label>
                      <input
                        id="prs-access"
                        type="text"
                        value={form.siteAccess}
                        onChange={(e) => updateField('siteAccess', e.target.value)}
                        placeholder="Gate widths, indoor headroom, overhead cables, or ground surface notes"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] placeholder:text-[#29242A]/40 focus:border-[#B64C6D] focus:outline-none"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="prs-extra" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Additional Requirements
                      </label>
                      <textarea
                        id="prs-extra"
                        rows={3}
                        value={form.additionalRequirements}
                        onChange={(e) => updateField('additionalRequirements', e.target.value)}
                        placeholder="Delivery windows, shutdown timings, or rigging considerations"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] placeholder:text-[#29242A]/40 focus:border-[#B64C6D] focus:outline-none resize-y"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#5B3758]/12 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3 border border-[#5B3758]/30 text-[#5B3758] hover:border-[#5B3758] font-display font-medium text-sm inline-flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Continue to Contact Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 03: CONTACT INFORMATION & OPTIONAL FILE UPLOADS */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#5B3758] mb-1">
                      Step 03 — Contact Information &amp; Site Files
                    </h3>
                    <p className="text-sm text-[#29242A]/75">
                      Provide your contact details and optionally attach site photos, machinery images, or drawings.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="prs-name" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="prs-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] focus:border-[#B64C6D] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs text-[#B64C6D]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prs-company" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Company / Organisation
                      </label>
                      <input
                        id="prs-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="Company name"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] focus:border-[#B64C6D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="prs-phone" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="prs-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] focus:border-[#B64C6D] focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs text-[#B64C6D]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="prs-email" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="prs-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] focus:border-[#B64C6D] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-[#B64C6D]">{errors.email}</p>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label htmlFor="prs-notes" className="block text-xs font-mono text-[#5B3758] mb-1.5">
                        Additional Project Notes
                      </label>
                      <textarea
                        id="prs-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => updateField('notes', e.target.value)}
                        placeholder="Preferred callback hours or extra coordination notes"
                        className="w-full px-4 py-3 bg-white border border-[#5B3758]/25 text-sm text-[#29242A] focus:border-[#B64C6D] focus:outline-none resize-y"
                      />
                    </div>

                    {/* Optional Site Photographs & Project Document Uploads */}
                    <div className="md:col-span-2 space-y-3">
                      <span className="block text-xs font-mono text-[#5B3758]">
                        Optional Attachments — Site Photographs, Machinery Images, or Project Documents
                      </span>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
                        }}
                        role="button"
                        tabIndex={0}
                        className="border border-dashed border-[#5B3758]/35 bg-[#EAF3EB]/45 hover:bg-[#EAF3EB] p-6 text-center transition-colors cursor-pointer"
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          multiple
                          accept="image/*,.pdf,.dwg,.doc,.docx"
                          onChange={(e) => handleFilesAdded(e.target.files)}
                          className="hidden"
                        />
                        <Paperclip className="w-5 h-5 text-[#5B3758] mx-auto mb-2" aria-hidden="true" />
                        <p className="text-sm font-medium text-[#5B3758]">
                          Click to attach site photos, machinery specs, or PDF layouts
                        </p>
                        <p className="text-xs text-[#29242A]/65 mt-1">
                          Optional · Supports JPG, PNG, WebP, PDF (up to 6 files)
                        </p>
                      </div>

                      {attachments.length > 0 && (
                        <ul className="divide-y divide-[#5B3758]/10 border border-[#5B3758]/15 bg-white">
                          {attachments.map((file, idx) => (
                            <li
                              key={`${file.name}-${idx}`}
                              className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <FileText className="w-4 h-4 text-[#B64C6D] shrink-0" />
                                <span className="truncate font-medium text-[#29242A]">{file.name}</span>
                                <span className="font-mono text-[#29242A]/55 shrink-0 tabular-nums">
                                  {file.sizeLabel}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setAttachments((prev) => prev.filter((_, i) => i !== idx))
                                }
                                aria-label={`Remove ${file.name}`}
                                className="p-1 text-[#5B3758]/60 hover:text-[#B64C6D] cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Privacy Consent */}
                    <div className="md:col-span-2 pt-2">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.consent}
                          onChange={(e) => updateField('consent', e.target.checked)}
                          className="mt-1 w-4 h-4 accent-[#5B3758]"
                        />
                        <span className="text-xs leading-relaxed text-[#29242A]/80">
                          I consent to Strata Heavy Lift using the project and contact information
                          provided above to respond to this crane rental enquiry in accordance with
                          the Privacy Policy.
                        </span>
                      </label>
                      {errors.consent && (
                        <p role="alert" className="mt-1.5 text-xs text-[#B64C6D]">{errors.consent}</p>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#5B3758]/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-3 border border-[#5B3758]/30 text-[#5B3758] hover:border-[#5B3758] font-display font-medium text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Project Info</span>
                    </button>
                    <button
                      type="submit"
                      className="px-7 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Submit Project Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
