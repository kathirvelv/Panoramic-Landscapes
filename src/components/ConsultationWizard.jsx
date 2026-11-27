import React, { useState } from 'react';
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  CheckSquare, 
  DollarSign, 
  Calendar, 
  Upload, 
  FileText, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  X,
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ConsultationWizard({ isModal = false, onClose = () => {} }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Contact & Location
    fullName: '',
    phone: '',
    email: '',
    propertyAddress: '',
    neighborhood: 'Hope Valley',

    // Step 2: Project Scope
    scopes: ['Natural Stone Patio', 'Structural Boulder Wall'],

    // Step 3: Investment Budget
    budget: '$50,000 – $75,000',

    // Step 4: Timeline & Uploads
    timeline: 'Immediate / Next 30–60 Days',
    notes: '',
    files: [
      { name: 'Duke_Forest_Estate_Lot_Survey.pdf', size: '2.4 MB' },
      { name: 'Rear_Slope_Existing_Grade.jpg', size: '4.1 MB' }
    ],
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const scopeOptions = [
    { id: 'patio', label: 'Natural Stone Patio', desc: 'Custom thermal bluestone, irregular flagstone' },
    { id: 'wall', label: 'Boulder Retaining Wall', desc: 'Native granite & fieldstone slope stabilization' },
    { id: 'kitchen', label: 'Architectural Outdoor Kitchen', desc: 'Marine-grade culinary suite, concrete bars' },
    { id: 'fire', label: 'Fire Feature / Fireplace', desc: 'Custom-poured propane or wood-burning focal point' },
    { id: 'lighting_water', label: 'Lighting & Water Showcase', desc: 'LED wash lighting & pondless recirculating streams' },
  ];

  const budgetOptions = [
    { value: '$20,000 – $35,000', label: '$20,000 – $35,000', tier: 'Foundation Estate Tier', desc: 'Entry natural stone patio or single structural terrace.' },
    { value: '$35,000 – $50,000', label: '$35,000 – $50,000', tier: 'Architectural Tier', desc: 'Multi-level patio with stone steps and integrated seating wall.' },
    { value: '$50,000 – $75,000', label: '$50,000 – $75,000', tier: 'Signature Resort Tier', desc: 'Expansive flagstone, boulder retention, and custom fire feature.' },
    { value: '$75,000+', label: '$75,000+', tier: 'Master Estate Commission', desc: 'Full outdoor living suite, culinary kitchen, cascading water & lighting.' },
  ];

  const timelineOptions = [
    'Immediate / Next 30–60 Days',
    'Spring / Summer Planning',
    'Fall / Year-End Commission',
    'Architectural Blueprints Phase'
  ];

  const neighborhoods = [
    'Hope Valley',
    'Duke Forest',
    'Trinity Park',
    'Governors Club',
    'Chapel Hill',
    'Forest Hills',
    'Other Triangle Location'
  ];

  const handleScopeToggle = (scopeLabel) => {
    setFormData((prev) => {
      const exists = prev.scopes.includes(scopeLabel);
      if (exists) {
        return { ...prev, scopes: prev.scopes.filter((s) => s !== scopeLabel) };
      } else {
        return { ...prev, scopes: [...prev.scopes, scopeLabel] };
      }
    });
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
      if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid email is required';
      if (!formData.propertyAddress.trim()) newErrors.propertyAddress = 'Property street address is required';
    }
    if (step === 2) {
      if (formData.scopes.length === 0) newErrors.scopes = 'Please select at least one hardscaping scope item';
    }
    if (step === 3) {
      if (!formData.budget) newErrors.budget = 'Please select a realistic investment budget tier';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(4, prev + 1));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#FFF2D1', '#8E6322', '#FFFFFF']
      });
    } catch {
      // safe fallback
    }

    setIsSubmitted(true);
  };

  const handleFileUploadMock = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newFiles = files.map(f => ({
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`
      }));
      setFormData(prev => ({ ...prev, files: [...prev.files, ...newFiles] }));
    }
  };

  const removeFile = (index) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="w-full bg-estate-900 border border-estate-800 rounded-2xl overflow-hidden shadow-2xl relative">
      {/* Top Header with Commission Status */}
      <div className="px-6 py-5 bg-estate-950 border-b border-estate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-serif uppercase tracking-widest text-gold-400 font-semibold">
              Limited Commissions Calendar • 2026 Season
            </span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white mt-1">
            Elite Architectural Consultation Request
          </h3>
        </div>

        {/* Lead Quality Psychological Anchor Badge */}
        <div className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-estate-900 border border-gold-500/30 text-xs text-gold-300">
          <Lock className="w-3.5 h-3.5 text-gold-400" />
          <span>Minimum Commission: $20,000</span>
        </div>
      </div>

      {/* Wizard Progress Bar */}
      {!isSubmitted && (
        <div className="px-6 pt-6 pb-2 border-b border-estate-800/60 bg-estate-900/50">
          <div className="flex items-center justify-between max-w-2xl mx-auto mb-2 text-xs">
            <span className={`font-semibold ${currentStep >= 1 ? 'text-gold-300' : 'text-estate-500'}`}>
              1. Contact & Location
            </span>
            <span className={`font-semibold ${currentStep >= 2 ? 'text-gold-300' : 'text-estate-500'}`}>
              2. Scope
            </span>
            <span className={`font-semibold ${currentStep >= 3 ? 'text-gold-300' : 'text-estate-500'}`}>
              3. Investment Tier
            </span>
            <span className={`font-semibold ${currentStep >= 4 ? 'text-gold-300' : 'text-estate-500'}`}>
              4. Timeline & Media
            </span>
          </div>

          <div className="w-full h-1.5 bg-estate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-gold-600 via-gold-400 to-gold-500 transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Main Body */}
      <div className="p-6 sm:p-8">
        {isSubmitted ? (
          <div className="py-12 text-center space-y-6 max-w-xl mx-auto">
            <div className="w-20 h-20 rounded-full bg-gold-500/20 border-2 border-gold-400 text-gold-300 flex items-center justify-center mx-auto shadow-gold-glow animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-serif uppercase tracking-widest text-gold-400 font-bold">
                Consultation Priority Confirmed
              </span>
              <h4 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Thank You, {formData.fullName || 'Valued Estate Owner'}
              </h4>
              <p className="text-sm text-estate-300 leading-relaxed">
                Your architectural hardscaping blueprint request for <strong className="text-gold-200">{formData.propertyAddress || 'your estate'}</strong> has been assigned to our Senior Hardscape Architect.
              </p>
            </div>

            {/* Summary Ticket */}
            <div className="bg-estate-950 p-5 rounded-xl border border-estate-800 text-left text-xs space-y-2.5">
              <div className="flex justify-between border-b border-estate-800 pb-2">
                <span className="text-estate-400">Target Budget Tier:</span>
                <span className="text-gold-300 font-semibold">{formData.budget}</span>
              </div>
              <div className="flex justify-between border-b border-estate-800 pb-2">
                <span className="text-estate-400">Selected Scopes:</span>
                <span className="text-estate-200 font-medium text-right">{formData.scopes.join(', ')}</span>
              </div>
              <div className="flex justify-between border-b border-estate-800 pb-2">
                <span className="text-estate-400">Neighborhood / Region:</span>
                <span className="text-estate-200 font-medium">{formData.neighborhood}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-estate-400">Next Action:</span>
                <span className="text-emerald-400 font-medium">Site audit call within 24 business hours</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs text-estate-400">
                Need immediate answers? Call our direct master mason desk:{' '}
                <a href="tel:9195550192" className="text-gold-300 font-bold hover:underline">
                  (919) 555-0192
                </a>
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: CONTACT & LOCATION */}
            {currentStep === 1 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-estate-800 pb-3">
                  <h4 className="text-lg font-serif font-semibold text-white">
                    Step 1: Contact & Property Location
                  </h4>
                  <p className="text-xs text-estate-400 mt-1">
                    Validating service availability for Durham, Chapel Hill, and Triangle private estates.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-3 w-4 h-4 text-estate-500" />
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Dr. Alexander Wright"
                        className={`w-full pl-10 pr-4 py-2.5 bg-estate-950 border rounded-lg text-sm text-estate-100 placeholder-estate-600 focus:outline-none focus:ring-2 focus:ring-gold-500 ${
                          errors.fullName ? 'border-red-500' : 'border-estate-700'
                        }`}
                      />
                    </div>
                    {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-3 w-4 h-4 text-estate-500" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(919) 555-0192"
                        className={`w-full pl-10 pr-4 py-2.5 bg-estate-950 border rounded-lg text-sm text-estate-100 placeholder-estate-600 focus:outline-none focus:ring-2 focus:ring-gold-500 ${
                          errors.phone ? 'border-red-500' : 'border-estate-700'
                        }`}
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3 w-4 h-4 text-estate-500" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="wright@duke.edu"
                        className={`w-full pl-10 pr-4 py-2.5 bg-estate-950 border rounded-lg text-sm text-estate-100 placeholder-estate-600 focus:outline-none focus:ring-2 focus:ring-gold-500 ${
                          errors.email ? 'border-red-500' : 'border-estate-700'
                        }`}
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                      Estate Community / Neighborhood
                    </label>
                    <select
                      value={formData.neighborhood}
                      onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                      className="w-full px-4 py-2.5 bg-estate-950 border border-estate-700 rounded-lg text-sm text-estate-100 focus:outline-none focus:ring-2 focus:ring-gold-500"
                    >
                      {neighborhoods.map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                    Property Street Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-estate-500" />
                    <input
                      type="text"
                      value={formData.propertyAddress}
                      onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })}
                      placeholder="e.g. 3400 Cornwallis Rd, Duke Forest, NC"
                      className={`w-full pl-10 pr-4 py-2.5 bg-estate-950 border rounded-lg text-sm text-estate-100 placeholder-estate-600 focus:outline-none focus:ring-2 focus:ring-gold-500 ${
                        errors.propertyAddress ? 'border-red-500' : 'border-estate-700'
                      }`}
                    />
                  </div>
                  {errors.propertyAddress && <p className="text-xs text-red-400 mt-1">{errors.propertyAddress}</p>}
                </div>
              </div>
            )}

            {/* STEP 2: PROJECT SCOPE SELECTION */}
            {currentStep === 2 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-estate-800 pb-3">
                  <h4 className="text-lg font-serif font-semibold text-white">
                    Step 2: Project Scope Selection
                  </h4>
                  <p className="text-xs text-estate-400 mt-1">
                    Select all architectural elements you wish to integrate into your master layout.
                  </p>
                </div>

                <div className="space-y-3">
                  {scopeOptions.map((item) => {
                    const isChecked = formData.scopes.includes(item.label);
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleScopeToggle(item.label)}
                        className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
                          isChecked 
                            ? 'bg-estate-850 border-gold-500/80 shadow-gold-glow/20' 
                            : 'bg-estate-950 border-estate-800 hover:border-estate-700'
                        }`}
                      >
                        <div className={`mt-0.5 w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                          isChecked ? 'bg-gold-500 border-gold-500 text-estate-950' : 'border-estate-600 bg-estate-900'
                        }`}>
                          {isChecked && <CheckCircle2 className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className={`text-sm font-serif font-semibold ${isChecked ? 'text-gold-200' : 'text-white'}`}>
                            {item.label}
                          </div>
                          <div className="text-xs text-estate-400 mt-0.5">{item.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {errors.scopes && <p className="text-xs text-red-400 mt-1">{errors.scopes}</p>}
              </div>
            )}

            {/* STEP 3: REALISTIC INVESTMENT BUDGET */}
            {currentStep === 3 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-estate-800 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-serif font-semibold text-white">
                      Step 3: Realistic Investment Budget
                    </h4>
                    <p className="text-xs text-estate-400 mt-1">
                      Our structural stonework is built with zero-compromise natural materials and master engineering.
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-gold-400 bg-gold-950/80 border border-gold-800/60 px-2.5 py-1 rounded">
                    Lead Anchor: $20,000+
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {budgetOptions.map((b) => {
                    const isSelected = formData.budget === b.value;
                    return (
                      <div
                        key={b.value}
                        onClick={() => setFormData({ ...formData, budget: b.value })}
                        className={`p-5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                          isSelected 
                            ? 'bg-estate-850 border-gold-400 shadow-luxury-card' 
                            : 'bg-estate-950 border-estate-800 hover:border-estate-700'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden pointer-events-none">
                            <div className="absolute transform rotate-45 bg-gold-500 text-estate-950 font-bold text-[9px] py-0.5 right-[-35px] top-[18px] w-[120px] text-center shadow">
                              SELECTED
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-2 mb-2">
                          <DollarSign className={`w-4 h-4 ${isSelected ? 'text-gold-400' : 'text-estate-500'}`} />
                          <span className="font-serif text-lg font-bold text-white">{b.label}</span>
                        </div>
                        <div className="text-xs font-semibold text-gold-300 mb-1">{b.tier}</div>
                        <p className="text-xs text-estate-400">{b.desc}</p>
                      </div>
                    );
                  })}
                </div>
                {errors.budget && <p className="text-xs text-red-400 mt-1">{errors.budget}</p>}
              </div>
            )}

            {/* STEP 4: TIMELINE & UPLOADS */}
            {currentStep === 4 && (
              <div className="space-y-5 animate-fadeIn">
                <div className="border-b border-estate-800 pb-3">
                  <h4 className="text-lg font-serif font-semibold text-white">
                    Step 4: Timeline & Property Survey Media
                  </h4>
                  <p className="text-xs text-estate-400 mt-1">
                    Upload existing photos, lot surveys, or landscape blueprints for our engineers to review before the site audit.
                  </p>
                </div>

                {/* Timeline Dropdown */}
                <div>
                  <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                    Desired Completion Window
                  </label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-4 py-2.5 bg-estate-950 border border-estate-700 rounded-lg text-sm text-estate-100 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  >
                    {timelineOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {/* Drag and Drop Zone */}
                <div>
                  <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                    Upload Property Photos / Survey Maps
                  </label>
                  <label 
                    onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragActive(false);
                      handleFileUploadMock({ target: { files: e.dataTransfer.files } });
                    }}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer flex flex-col items-center justify-center transition-all ${
                      dragActive ? 'border-gold-400 bg-gold-950/20' : 'border-estate-700 bg-estate-950/60 hover:border-gold-500/50'
                    }`}
                  >
                    <Upload className="w-8 h-8 text-gold-400 mb-2 animate-bounce" />
                    <span className="text-sm font-serif font-semibold text-estate-100">
                      Click to Browse or Drag & Drop Files
                    </span>
                    <span className="text-xs text-estate-500 mt-1">
                      Supports PDF, PNG, JPG surveys, Drone photos (up to 50MB)
                    </span>
                    <input 
                      type="file" 
                      multiple 
                      className="hidden" 
                      onChange={handleFileUploadMock}
                    />
                  </label>
                </div>

                {/* Uploaded File Previews */}
                {formData.files.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-xs font-medium text-estate-400 uppercase tracking-wider">
                      Attached Project Assets ({formData.files.length})
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {formData.files.map((file, i) => (
                        <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-estate-950 border border-estate-800 text-xs">
                          <div className="flex items-center gap-2 truncate">
                            <FileText className="w-4 h-4 text-gold-400 flex-shrink-0" />
                            <span className="text-estate-200 truncate">{file.name}</span>
                            <span className="text-estate-500">({file.size})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(i)}
                            className="p-1 text-estate-500 hover:text-red-400"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Additional Vision Notes */}
                <div>
                  <label className="block text-xs font-medium text-estate-300 uppercase tracking-wider mb-1.5">
                    Architectural Vision & Specific Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Terraced grade slope stabilization with thermal bluestone entertainment area overlooking Duke Forest..."
                    className="w-full px-4 py-2.5 bg-estate-950 border border-estate-700 rounded-lg text-sm text-estate-100 placeholder-estate-600 focus:outline-none focus:ring-2 focus:ring-gold-500"
                  />
                </div>
              </div>
            )}

            {/* Wizard Navigation Action Buttons */}
            <div className="pt-4 border-t border-estate-800 flex items-center justify-between gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-5 py-2.5 rounded-lg border border-estate-700 text-estate-300 hover:text-white hover:border-estate-500 text-xs font-serif uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
              ) : (
                <div />
              )}

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-2.5 rounded-lg font-serif text-xs uppercase tracking-widest font-bold bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-estate-950 shadow-gold-glow hover:scale-[1.02] flex items-center gap-2 transition-all"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5 text-estate-950" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-8 py-3 rounded-lg font-serif text-xs uppercase tracking-widest font-bold bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 text-estate-950 shadow-gold-glow hover:scale-[1.02] flex items-center gap-2 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-estate-950" />
                  <span>Submit Consultation Commission</span>
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
