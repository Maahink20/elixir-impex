import { useState, useEffect, useRef, useId } from 'react';
import { Send, CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import { generateEnquirySubmissionUrl } from '../utils/whatsapp';

const COUNTRY_SUGGESTIONS = [
  'United States',
  'United Kingdom',
  'United Arab Emirates',
  'Germany',
  'India',
  'Singapore',
  'Australia',
  'South Africa',
  'Kenya',
  'Nigeria',
  'Brazil',
  'Saudi Arabia',
  'Vietnam',
  'Philippines',
  'Malaysia',
  'Canada',
];

const FIELD_ORDER = ['name', 'number', 'country', 'amount', 'address'];

const validateFieldValue = (field, value) => {
  const trimmed = (value || '').trim();
  switch (field) {
    case 'name':
      return trimmed ? '' : 'Please enter your full name.';
    case 'number':
      if (!trimmed) return 'Please enter your phone or WhatsApp number.';
      return /^[+\d\s().-]{6,22}$/.test(trimmed)
        ? ''
        : 'Please enter a valid contact number (including country code).';
    case 'country':
      return trimmed ? '' : 'Please enter your destination country.';
    case 'amount':
      return trimmed ? '' : 'Please specify the amount of medicine required.';
    case 'address':
      return trimmed.length >= 5
        ? ''
        : 'Please provide your complete delivery or company address.';
    default:
      return '';
  }
};

/**
 * Shared accessible pharmaceutical export enquiry form.
 * Collects: Name, Number, Country, Amount of medicine, and Address.
 */
const EnquiryForm = ({
  headingId,
  selectedProduct = null,
  initialAmount = '',
  enquiryItems = [],
  autoFocusFirst = false,
  compact = false,
  onSuccess = null,
}) => {
  const uid = useId();
  const fieldRefs = useRef({});

  const [formData, setFormData] = useState({
    name: '',
    number: '',
    country: '',
    medicineName: selectedProduct ? `${selectedProduct.name} (${selectedProduct.strength})` : '',
    amount: initialAmount || (selectedProduct?.moq ? `${selectedProduct.moq} units` : ''),
    address: '',
  });

  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState('');

  // Sync product / initialAmount when the modal opens with a different medicine
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      medicineName: selectedProduct
        ? `${selectedProduct.name} (${selectedProduct.strength})`
        : prev.medicineName,
      amount:
        initialAmount ||
        (selectedProduct?.moq ? `${selectedProduct.moq} units` : prev.amount),
    }));
    setSubmittedUrl('');
  }, [selectedProduct, initialAmount]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear existing error non-intrusively as the user fixes the value
    if (errors[name]) {
      const nextErr = validateFieldValue(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!touched[name]) return;
    const err = validateFieldValue(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleInputFocusCapture = (name) => {
    setTouched((prev) => (prev[name] ? prev : { ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors = {};
    let firstInvalidField = null;

    for (const field of FIELD_ORDER) {
      const err = validateFieldValue(field, formData[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidField) firstInvalidField = field;
      }
    }

    if (firstInvalidField) {
      setErrors(nextErrors);
      setTouched({ name: true, number: true, country: true, amount: true, address: true });
      fieldRefs.current[firstInvalidField]?.focus();
      return;
    }

    setIsSubmitting(true);

    const activeItems = selectedProduct
      ? [{ product: selectedProduct, quantity: formData.amount }]
      : enquiryItems;

    const whatsappUrl = generateEnquirySubmissionUrl(formData, activeItems);
    setSubmittedUrl(whatsappUrl);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (onSuccess) {
      onSuccess({ formData, whatsappUrl });
    }

    setIsSubmitting(false);
  };

  const inputBaseClass = (hasError) =>
    [
      'w-full bg-[#F7F6F2] text-[#183E33] text-base px-4 py-3 min-h-[48px] border transition-colors duration-200 placeholder:text-[#183E33]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]',
      hasError
        ? 'border-[#9E2A2B] bg-[#FFF8F8]'
        : 'border-[#183E33]/30 focus:border-[#183E33]',
    ].join(' ');

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={headingId}
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      {submittedUrl && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 border border-[#183E33]/30 bg-[#E4EAE3] text-[#183E33] text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 size={18} aria-hidden="true" className="shrink-0 mt-0.5 text-[#183E33]" />
            <div>
              <p className="font-semibold">Enquiry prepared for WhatsApp Export Desk</p>
              <p className="text-xs text-[#183E33]/80 mt-0.5">
                If WhatsApp did not open automatically, continue using the direct link.
              </p>
            </div>
          </div>
          <a
            href={submittedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#183E33] text-[#EEEDE7] px-4 py-2 rounded-full text-xs font-medium tracking-wide shrink-0 hover:bg-[#123027] transition-colors"
          >
            <MessageCircle size={14} aria-hidden="true" />
            <span>Open WhatsApp</span>
          </a>
        </div>
      )}

      {/* Selected Medicine Context (when triggered from a specific SKU) */}
      {selectedProduct ? (
        <div className={`${compact ? 'p-3' : 'p-4'} border border-[#183E33]/20 bg-[#F3F2EC] flex items-center justify-between gap-4`}>
          <div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#183E33]/65 font-semibold block">
              Selected Formulation
            </span>
            <p className="font-serif text-lg text-[#183E33] leading-snug mt-0.5">
              {selectedProduct.name} — {selectedProduct.strength}
            </p>
            <p className="text-xs text-[#183E33]/75 mt-0.5">
              {selectedProduct.dosageForm} • Pack: {selectedProduct.packSize}
            </p>
          </div>
        </div>
      ) : enquiryItems.length === 0 ? (
        <div className="flex flex-col">
          <label
            htmlFor={`${uid}-medicineName`}
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183E33] mb-1.5"
          >
            Medicine / Formulation Name
          </label>
          <input
            id={`${uid}-medicineName`}
            type="text"
            name="medicineName"
            value={formData.medicineName}
            onChange={handleChange}
            placeholder="e.g., Amoxicillin 500mg Tablets, Omeprazole 20mg"
            enterKeyHint="next"
            className={inputBaseClass(false)}
          />
        </div>
      ) : null}

      {/* 1. Full Name */}
      <div className="flex flex-col">
        <label
          htmlFor={`${uid}-name`}
          className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183E33] mb-1.5"
        >
          Name <span aria-hidden="true" className="text-[#9E2A2B]">*</span>
        </label>
        <input
          ref={(el) => (fieldRefs.current.name = el)}
          id={`${uid}-name`}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          onFocus={() => handleInputFocusCapture('name')}
          onBlur={handleBlur}
          autoComplete="name"
          enterKeyHint="next"
          maxLength={100}
          required
          autoFocus={autoFocusFirst}
          placeholder="Your full name"
          aria-invalid={errors.name ? 'true' : undefined}
          aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          className={inputBaseClass(Boolean(errors.name))}
        />
        {errors.name && (
          <p id={`${uid}-name-error`} className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{errors.name}</span>
          </p>
        )}
      </div>

      {/* 2. Phone / WhatsApp Number & 3. Country */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col">
          <label
            htmlFor={`${uid}-number`}
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183E33] mb-1.5"
          >
            Number <span aria-hidden="true" className="text-[#9E2A2B]">*</span>
          </label>
          <input
            ref={(el) => (fieldRefs.current.number = el)}
            id={`${uid}-number`}
            type="tel"
            name="number"
            value={formData.number}
            onChange={handleChange}
            onFocus={() => handleInputFocusCapture('number')}
            onBlur={handleBlur}
            autoComplete="tel"
            inputMode="tel"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            required
            placeholder="+1 555 234 5678"
            aria-invalid={errors.number ? 'true' : undefined}
            aria-describedby={errors.number ? `${uid}-number-error` : undefined}
            className={inputBaseClass(Boolean(errors.number))}
          />
          {errors.number && (
            <p id={`${uid}-number-error`} className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
              <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
              <span>{errors.number}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col">
          <label
            htmlFor={`${uid}-country`}
            className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183E33] mb-1.5"
          >
            Country <span aria-hidden="true" className="text-[#9E2A2B]">*</span>
          </label>
          <input
            ref={(el) => (fieldRefs.current.country = el)}
            id={`${uid}-country`}
            type="text"
            name="country"
            list={`${uid}-country-list`}
            value={formData.country}
            onChange={handleChange}
            onFocus={() => handleInputFocusCapture('country')}
            onBlur={handleBlur}
            autoComplete="country-name"
            enterKeyHint="next"
            required
            placeholder="Select or type country"
            aria-invalid={errors.country ? 'true' : undefined}
            aria-describedby={errors.country ? `${uid}-country-error` : undefined}
            className={inputBaseClass(Boolean(errors.country))}
          />
          <datalist id={`${uid}-country-list`}>
            {COUNTRY_SUGGESTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {errors.country && (
            <p id={`${uid}-country-error`} className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
              <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
              <span>{errors.country}</span>
            </p>
          )}
        </div>
      </div>

      {/* 4. Amount of Medicine */}
      <div className="flex flex-col">
        <label
          htmlFor={`${uid}-amount`}
          className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183E33] mb-1.5"
        >
          Amount of Medicine <span aria-hidden="true" className="text-[#9E2A2B]">*</span>
        </label>
        <input
          ref={(el) => (fieldRefs.current.amount = el)}
          id={`${uid}-amount`}
          type="text"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          onFocus={() => handleInputFocusCapture('amount')}
          onBlur={handleBlur}
          inputMode="numeric"
          enterKeyHint="next"
          required
          placeholder="e.g., 1,000 boxes / 50,000 tablets"
          aria-invalid={errors.amount ? 'true' : undefined}
          aria-describedby={
            errors.amount ? `${uid}-amount-hint ${uid}-amount-error` : `${uid}-amount-hint`
          }
          className={inputBaseClass(Boolean(errors.amount))}
        />
        <span id={`${uid}-amount-hint`} className="mt-1 text-xs text-[#183E33]/65">
          Specify quantity in boxes, vials, packs, or total units.
        </span>
        {errors.amount && (
          <p id={`${uid}-amount-error`} className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{errors.amount}</span>
          </p>
        )}
      </div>

      {/* 5. Address */}
      <div className="flex flex-col">
        <label
          htmlFor={`${uid}-address`}
          className="text-xs uppercase tracking-[0.14em] font-semibold text-[#183E33] mb-1.5"
        >
          Address <span aria-hidden="true" className="text-[#9E2A2B]">*</span>
        </label>
        <textarea
          ref={(el) => (fieldRefs.current.address = el)}
          id={`${uid}-address`}
          name="address"
          value={formData.address}
          onChange={handleChange}
          onFocus={() => handleInputFocusCapture('address')}
          onBlur={handleBlur}
          autoComplete="street-address"
          rows={compact ? 2 : 3}
          maxLength={350}
          required
          placeholder="Street address, city, postal code, and port/receiving facility"
          aria-invalid={errors.address ? 'true' : undefined}
          aria-describedby={errors.address ? `${uid}-address-error` : undefined}
          className={`${inputBaseClass(Boolean(errors.address))} resize-y ${compact ? 'min-h-[68px]' : 'min-h-[92px]'}`}
        />
        {errors.address && (
          <p id={`${uid}-address-error`} className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
            <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
            <span>{errors.address}</span>
          </p>
        )}
      </div>

      {/* Submit Action */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-[52px] rounded-full bg-[#183E33] hover:bg-[#123027] disabled:opacity-60 text-[#EEEDE7] text-xs sm:text-sm font-medium tracking-[0.12em] uppercase px-8 py-3.5 transition-colors duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183E33]"
      >
        <Send size={16} aria-hidden="true" />
        <span>{isSubmitting ? 'Preparing Enquiry...' : 'Submit Medicine Enquiry'}</span>
      </button>
    </form>
  );
};

export default EnquiryForm;
