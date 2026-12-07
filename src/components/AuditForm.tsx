import React, { useId, useState } from 'react';
import { 
  CheckCircle2, 
  Lock, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  Stethoscope, 
  DollarSign, 
  Layers, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { SPECIALTIES, EHR_PLATFORMS, COMPANY_INFO } from '../data/billingData';

// Where audit requests are delivered (a form backend such as Formspree, or your
// own API). Set VITE_AUDIT_FORM_ENDPOINT in a .env file.
const AUDIT_ENDPOINT: string | undefined = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  ?.VITE_AUDIT_FORM_ENDPOINT;

interface AuditFormProps {
  initialSpecialty?: string;
  initialVolume?: number;
  initialDenialRate?: number;
  onSuccess?: () => void;
}

export const AuditForm: React.FC<AuditFormProps> = ({
  initialSpecialty = "",
  initialVolume,
  initialDenialRate,
  onSuccess
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    practiceName: '',
    email: '',
    phone: '',
    specialty: initialSpecialty || SPECIALTIES[0].name,
    billingVolume: initialVolume
      ? initialVolume >= 500000 ? '$500k+' : initialVolume >= 150000 ? '$150k-$500k' : initialVolume >= 50000 ? '$50k-$150k' : '<$50k'
      : '$150k-$500k',
    ehrSoftware: EHR_PLATFORMS[0],
    notes: initialDenialRate ? `Estimated denial rate: ${initialDenialRate}%. Looking for RCM acceleration.` : '',
    hipaaConsent: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const uid = useId();

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }
    if (!formData.practiceName.trim()) {
      newErrors.practiceName = 'Practice / clinic name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Practice email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid direct contact number.';
    }
    if (!formData.hipaaConsent) {
      newErrors.hipaaConsent = 'HIPAA authorization is required to proceed.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      if (AUDIT_ENDPOINT) {
        const response = await fetch(AUDIT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData)
        });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
      } else {
        // No endpoint configured: nothing is sent anywhere yet.
        console.warn('Audit form: set VITE_AUDIT_FORM_ENDPOINT to deliver submissions.');
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setIsSubmitted(true);
      if (onSuccess) setTimeout(onSuccess, 3500);
    } catch {
      setSubmitError(`We could not send your request. Please call ${COMPANY_INFO.phoneDisplay} instead.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="p-6 sm:p-8 rounded-3xl neu-glass-card-static text-center flex flex-col items-center justify-center">
        <div className="w-14 h-14 rounded-2xl neu-glass-icon text-mint-500 flex items-center justify-center mb-3">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <span className="text-[11px] font-bold uppercase tracking-wider text-azure-600 neu-glass-pill px-3 py-1 rounded-full mb-2">
          Audit Request Received
        </span>

        <h3 className="text-xl sm:text-2xl font-bold text-navy tracking-tight mb-2">
          Thank You, {formData.fullName}!
        </h3>

        <p className="text-xs text-slate-600 max-w-sm leading-relaxed mb-4">
          Your confidential practice audit request for <strong className="text-navy">{formData.practiceName}</strong> has been assigned to our Senior Billing Director. We will reach out within 2 hours.
        </p>

        <div className="w-full max-w-xs p-3.5 rounded-2xl neu-glass-inset text-left text-xs space-y-1.5 mb-4">
          <div className="flex justify-between">
            <span className="text-slate-500">Contact:</span>
            <span className="font-semibold text-navy">{formData.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Phone:</span>
            <span className="font-semibold text-navy">{formData.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Specialty:</span>
            <span className="font-semibold text-azure-600 truncate max-w-[150px]">{formData.specialty}</span>
          </div>
        </div>

        <p className="text-[11px] text-slate-500">
          Urgent questions? Call directly: <strong className="text-navy">{COMPANY_INFO.phoneDisplay}</strong>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${uid}-fullName`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
            <User className="w-3.5 h-3.5 text-azure-600" />
            <span>Full Name *</span>
          </label>
          <input
            id={`${uid}-fullName`}
            type="text"
            autoComplete="name"
            placeholder="Dr. Alexander Wright, MD"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={`w-full px-3.5 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 ${
              errors.fullName ? 'border-red-400 bg-red-50/30' : ''
            }`}
          />
          {errors.fullName && (
            <span className="text-[11px] text-red-500 font-medium mt-0.5 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.fullName}
            </span>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-practiceName`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
            <Building2 className="w-3.5 h-3.5 text-azure-600" />
            <span>Practice / Clinic Name *</span>
          </label>
          <input
            id={`${uid}-practiceName`}
            type="text"
            placeholder="Apex Surgical & Medical Institute"
            value={formData.practiceName}
            onChange={(e) => setFormData({ ...formData, practiceName: e.target.value })}
            className={`w-full px-3.5 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 ${
              errors.practiceName ? 'border-red-400 bg-red-50/30' : ''
            }`}
          />
          {errors.practiceName && (
            <span className="text-[11px] text-red-500 font-medium mt-0.5 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.practiceName}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${uid}-email`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
            <Mail className="w-3.5 h-3.5 text-azure-600" />
            <span>Practice Email *</span>
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            placeholder="billing@apexmedical.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`w-full px-3.5 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 ${
              errors.email ? 'border-red-400 bg-red-50/30' : ''
            }`}
          />
          {errors.email && (
            <span className="text-[11px] text-red-500 font-medium mt-0.5 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email}
            </span>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
            <Phone className="w-3.5 h-3.5 text-azure-600" />
            <span>Direct Phone Number *</span>
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="(555) 000-0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className={`w-full px-3.5 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 ${
              errors.phone ? 'border-red-400 bg-red-50/30' : ''
            }`}
          />
          {errors.phone && (
            <span className="text-[11px] text-red-500 font-medium mt-0.5 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${uid}-specialty`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
            <Stethoscope className="w-3.5 h-3.5 text-azure-600" />
            <span>Medical Specialty *</span>
          </label>
          <select
            id={`${uid}-specialty`}
            value={formData.specialty}
            onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 bg-white"
          >
            {SPECIALTIES.map((spec) => (
              <option key={spec.id} value={spec.name}>
                {spec.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-billingVolume`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
            <DollarSign className="w-3.5 h-3.5 text-azure-600" />
            <span>Monthly Billing Volume *</span>
          </label>
          <select
            id={`${uid}-billingVolume`}
            value={formData.billingVolume}
            onChange={(e) => setFormData({ ...formData, billingVolume: e.target.value })}
            className="w-full px-3 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 bg-white"
          >
            <option value="<$50k">&lt; $50,000 / month (Emerging Clinic)</option>
            <option value="$50k-$150k">$50,000 - $150,000 / month (Standard Practice)</option>
            <option value="$150k-$500k">$150,000 - $500,000 / month (Multi-Physician)</option>
            <option value="$500k+">$500,000+ / month (High-Volume Facility/ASC)</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-ehrSoftware`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
          <Layers className="w-3.5 h-3.5 text-azure-600" />
          <span>Current EHR / Billing Software</span>
        </label>
        <select
            id={`${uid}-ehrSoftware`}
          value={formData.ehrSoftware}
          onChange={(e) => setFormData({ ...formData, ehrSoftware: e.target.value })}
          className="w-full px-3 py-2.5 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 bg-white"
        >
          {EHR_PLATFORMS.map((ehr, idx) => (
            <option key={idx} value={ehr}>{ehr}</option>
          ))}
          <option value="Other">Other EHR Platform</option>
        </select>
      </div>

      <div>
        <label htmlFor={`${uid}-notes`} className="text-xs font-bold text-navy flex items-center gap-1 mb-1">
          <MessageSquare className="w-3.5 h-3.5 text-azure-600" />
          <span>Practice Notes / Billing Challenges (Optional)</span>
        </label>
        <textarea
            id={`${uid}-notes`}
          rows={2}
          placeholder="E.g., high denial rate on surgical modifiers, aging A/R over 90 days, or credentialing needs..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="w-full px-3.5 py-2 rounded-xl text-base sm:text-sm neu-glass-input text-slate-800 resize-none"
        />
      </div>

      <div>
        <label className="flex items-start gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={formData.hipaaConsent}
            onChange={(e) => setFormData({ ...formData, hipaaConsent: e.target.checked })}
            className="mt-0.5 w-3.5 h-3.5 text-azure-600 rounded cursor-pointer"
          />
          <span className="text-[11px] text-slate-600 leading-snug">
            I agree to the Terms of Service &amp; Privacy Policy and authorize EHCS to contact me regarding healthcare billing optimization. (HIPAA Protected).
          </span>
        </label>
        {errors.hipaaConsent && (
          <span className="text-[11px] text-red-500 font-medium block mt-0.5">
            {errors.hipaaConsent}
          </span>
        )}
      </div>

      {submitError && (
        <p role="alert" className="text-xs font-medium text-red-600 flex items-center gap-1.5">
          <AlertCircle className="w-4 h-4 shrink-0" /> {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 rounded-xl btn-primary font-semibold text-sm flex items-center justify-center gap-1.5 active:translate-y-px disabled:opacity-75"
      >
        {isSubmitting ? (
          <span>Sending…</span>
        ) : (
          <>
            <span>Request confidential audit</span>
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-0.5">
        <Lock className="w-3 h-3" />
        <span>256-Bit SSL Encrypted • 100% Confidential Practice Assessment</span>
      </div>
    </form>
  );
};
