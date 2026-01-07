import React, { useState } from 'react'
import { Link } from 'react-router-dom'

/**
 * Pre-Consultation Discovery Form
 * Collects information about prospective clients before their free consultation
 */

const OnboardingForm = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    website: '',
    industryType: '',
    otherIndustry: '',

    // Step 2: Company Size
    employeeCount: '',
    annualRevenue: '',
    yearsInBusiness: '',
    locations: '',

    // Step 3: Current Software Stack
    practiceManagement: [],
    otherPracticeManagement: '',
    accounting: [],
    otherAccounting: '',
    communication: [],
    otherCommunication: '',
    fileStorage: [],
    otherFileStorage: '',
    scheduling: [],
    otherScheduling: '',
    otherTools: '',

    // Step 4: Pain Points & Goals
    biggestChallenges: [],
    otherChallenge: '',
    timeWasters: '',
    aiExperience: '',
    aiToolsUsed: '',

    // Step 5: Goals & Budget
    primaryGoals: [],
    otherGoal: '',
    timeline: '',
    budget: '',
    decisionMaker: '',
    additionalNotes: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(null)

  const totalSteps = 5

  // API base URL - use production backend
  const API_BASE = 'https://offsetmy-backend.onrender.com'

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const toggleArrayField = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(v => v !== value)
        : [...prev[field], value]
    }))
  }

  // Map form industry type to API industry format
  const mapIndustry = (industryType, otherIndustry) => {
    const mapping = {
      'law-firm': 'Professional Services',
      'accounting': 'Professional Services',
      'marketing-agency': 'Marketing/Agency',
      'consulting': 'Professional Services',
      'financial-services': 'Finance',
      'other': otherIndustry || 'Other',
    }
    return mapping[industryType] || 'Other'
  }

  // Map employee count to API company size format
  const mapCompanySize = (employeeCount) => {
    const mapping = {
      '1-5': '1-10',
      '6-15': '11-50',
      '16-30': '11-50',
      '31-50': '51-200',
      '51-100': '51-200',
      '100+': '201-500',
    }
    return mapping[employeeCount] || '1-10'
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      // Build the assessment data from form responses
      const assessmentData = {
        // Company context
        yearsInBusiness: formData.yearsInBusiness,
        annualRevenue: formData.annualRevenue,
        locations: formData.locations,

        // Current software stack
        currentStack: {
          practiceManagement: [...formData.practiceManagement, formData.otherPracticeManagement].filter(Boolean),
          accounting: [...formData.accounting, formData.otherAccounting].filter(Boolean),
          communication: formData.communication,
          fileStorage: formData.fileStorage,
          scheduling: formData.scheduling,
          other: formData.otherTools,
        },

        // Pain points
        challenges: formData.biggestChallenges,
        otherChallenge: formData.otherChallenge,
        timeWasters: formData.timeWasters,

        // Goals
        goals: formData.primaryGoals,
        otherGoal: formData.otherGoal,

        // Decision context
        decisionMaker: formData.decisionMaker,
        additionalNotes: formData.additionalNotes,
      }

      // Build the API payload
      const payload = {
        contactEmail: formData.email,
        contactName: formData.contactName,
        companyName: formData.companyName,
        phone: formData.phone,
        website: formData.website,
        industry: mapIndustry(formData.industryType, formData.otherIndustry),
        companySize: mapCompanySize(formData.employeeCount),
        budgetRange: formData.budget || 'not-sure',
        timeline: formData.timeline,
        currentAiUsage: formData.aiExperience === 'none'
          ? 'None'
          : `${formData.aiExperience}${formData.aiToolsUsed ? ` - Tools: ${formData.aiToolsUsed}` : ''}`,
        primaryAiInterest: formData.primaryGoals.join(', '),
        // Store full assessment data
        assessmentData: assessmentData,
        // UTM tracking (get from URL params if present)
        utmSource: new URLSearchParams(window.location.search).get('utm_source'),
        utmMedium: new URLSearchParams(window.location.search).get('utm_medium'),
        utmCampaign: new URLSearchParams(window.location.search).get('utm_campaign'),
      }

      const response = await fetch(`${API_BASE}/api/ai-consulting/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to submit form')
      }

      setIsSubmitted(true)
      console.log('Form submitted successfully:', result)
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitError(error.message || 'Something went wrong. Please try again or email us directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.companyName && formData.contactName && formData.email && formData.industryType
      case 2:
        return formData.employeeCount && formData.yearsInBusiness
      case 3:
        return true // Software stack is optional
      case 4:
        return formData.biggestChallenges.length > 0
      case 5:
        return formData.primaryGoals.length > 0 && formData.timeline
      default:
        return false
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-8">
        <div className="max-w-lg text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-stone-800 mb-3">Thank You!</h1>
          <p className="text-stone-600 mb-6">
            We've received your information and will review it before our consultation.
            You should receive a welcome email shortly with next steps.
          </p>

          <div className="bg-white border border-stone-200 rounded-xl p-6 mb-8">
            <h3 className="font-medium text-stone-800 mb-2">Next Step: Schedule Your Call</h3>
            <p className="text-sm text-stone-600 mb-4">
              Book a free 30-minute discovery call to discuss your AI opportunities.
            </p>
            <a
              href="https://calendly.com/mariella-offsetmy/ai-solutions-discovery-call"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Schedule Discovery Call
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>

          <p className="text-sm text-stone-500 mb-4">
            Or explore our demo dashboards to see what's possible:
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-stone-600 hover:text-stone-800 transition-colors"
          >
            View Demo Dashboards →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <header className="bg-white border-b border-stone-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div>
            <Link to="/" className="text-stone-400 hover:text-stone-600 text-sm">← Back to Home</Link>
            <h1 className="text-lg font-semibold text-stone-800 mt-1">Pre-Consultation Discovery</h1>
          </div>
          <div className="text-sm text-stone-500">
            Step {currentStep} of {totalSteps}
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-3xl mx-auto">
          <div className="h-1 bg-stone-100">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-3xl mx-auto p-8">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="bg-white rounded-xl border border-stone-200 p-8">
            <h2 className="text-xl font-semibold text-stone-800 mb-2">Let's start with the basics</h2>
            <p className="text-stone-500 mb-8">Tell us about you and your company.</p>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Company Name *</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => updateField('companyName', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="Acme Law Firm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Your Name *</label>
                  <input
                    type="text"
                    value={formData.contactName}
                    onChange={(e) => updateField('contactName', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="John Smith"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="john@acmelaw.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Website</label>
                <input
                  type="url"
                  value={formData.website}
                  onChange={(e) => updateField('website', e.target.value)}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  placeholder="https://acmelaw.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Industry Type *</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'law-firm', label: 'Law Firm' },
                    { value: 'accounting', label: 'Accounting / CPA Firm' },
                    { value: 'marketing-agency', label: 'Marketing Agency' },
                    { value: 'consulting', label: 'Consulting Firm' },
                    { value: 'financial-services', label: 'Financial Services' },
                    { value: 'other', label: 'Other Professional Services' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('industryType', option.value)}
                      className={`p-4 text-left border-2 rounded-lg transition-all ${
                        formData.industryType === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="font-medium text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
                {formData.industryType === 'other' && (
                  <input
                    type="text"
                    value={formData.otherIndustry}
                    onChange={(e) => updateField('otherIndustry', e.target.value)}
                    className="w-full mt-3 px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="Please specify your industry..."
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Company Size */}
        {currentStep === 2 && (
          <div className="bg-white rounded-xl border border-stone-200 p-8">
            <h2 className="text-xl font-semibold text-stone-800 mb-2">Company Size & Structure</h2>
            <p className="text-stone-500 mb-8">Help us understand the scale of your operations.</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Number of Employees *</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: '1-5', label: '1-5' },
                    { value: '6-15', label: '6-15' },
                    { value: '16-30', label: '16-30' },
                    { value: '31-50', label: '31-50' },
                    { value: '51-100', label: '51-100' },
                    { value: '100+', label: '100+' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('employeeCount', option.value)}
                      className={`p-4 text-center border-2 rounded-lg transition-all ${
                        formData.employeeCount === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="font-medium text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Annual Revenue (Optional)</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'under-500k', label: 'Under $500K' },
                    { value: '500k-1m', label: '$500K - $1M' },
                    { value: '1m-3m', label: '$1M - $3M' },
                    { value: '3m-5m', label: '$3M - $5M' },
                    { value: '5m-10m', label: '$5M - $10M' },
                    { value: '10m+', label: '$10M+' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('annualRevenue', option.value)}
                      className={`p-4 text-center border-2 rounded-lg transition-all ${
                        formData.annualRevenue === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="font-medium text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Years in Business *</label>
                  <select
                    value={formData.yearsInBusiness}
                    onChange={(e) => updateField('yearsInBusiness', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  >
                    <option value="">Select...</option>
                    <option value="less-than-1">Less than 1 year</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10-20">10-20 years</option>
                    <option value="20+">20+ years</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">Number of Locations</label>
                  <select
                    value={formData.locations}
                    onChange={(e) => updateField('locations', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  >
                    <option value="">Select...</option>
                    <option value="1">1 (Single office)</option>
                    <option value="2-3">2-3 offices</option>
                    <option value="4-10">4-10 offices</option>
                    <option value="10+">10+ offices</option>
                    <option value="remote">Fully remote</option>
                    <option value="hybrid">Hybrid (office + remote)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Current Software Stack */}
        {currentStep === 3 && (
          <div className="bg-white rounded-xl border border-stone-200 p-8">
            <h2 className="text-xl font-semibold text-stone-800 mb-2">Current Software Stack</h2>
            <p className="text-stone-500 mb-8">Select all the tools you currently use. This helps us understand your existing workflows.</p>

            <div className="space-y-8">
              {/* Practice/Project Management */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Practice / Project Management</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'Clio', 'MyCase', 'PracticePanther', 'Smokeball', 'Karbon', 'TaxDome',
                    'Monday.com', 'Asana', 'Trello', 'ClickUp', 'Basecamp', 'Notion',
                    'None'
                  ].map(tool => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleArrayField('practiceManagement', tool)}
                      className={`p-3 text-sm text-left border-2 rounded-lg transition-all ${
                        formData.practiceManagement.includes(tool)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={formData.otherPracticeManagement}
                  onChange={(e) => updateField('otherPracticeManagement', e.target.value)}
                  className="w-full mt-3 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm"
                  placeholder="Other tools not listed..."
                />
              </div>

              {/* Accounting/Financial */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Accounting / Financial</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'QuickBooks Online', 'QuickBooks Desktop', 'Xero', 'FreshBooks',
                    'Sage', 'Wave', 'NetSuite', 'None'
                  ].map(tool => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleArrayField('accounting', tool)}
                      className={`p-3 text-sm text-left border-2 rounded-lg transition-all ${
                        formData.accounting.includes(tool)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={formData.otherAccounting}
                  onChange={(e) => updateField('otherAccounting', e.target.value)}
                  className="w-full mt-3 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none text-sm"
                  placeholder="Other tools not listed..."
                />
              </div>

              {/* Communication */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Communication / Email</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'Microsoft 365', 'Google Workspace', 'Slack', 'Microsoft Teams',
                    'Zoom', 'RingCentral', 'Intercom', 'None'
                  ].map(tool => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleArrayField('communication', tool)}
                      className={`p-3 text-sm text-left border-2 rounded-lg transition-all ${
                        formData.communication.includes(tool)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* File Storage */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Document / File Storage</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'SharePoint', 'Google Drive', 'Dropbox', 'Box',
                    'NetDocuments', 'iManage', 'OneDrive', 'Local Server', 'None'
                  ].map(tool => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleArrayField('fileStorage', tool)}
                      className={`p-3 text-sm text-left border-2 rounded-lg transition-all ${
                        formData.fileStorage.includes(tool)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scheduling */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Scheduling / Calendar</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    'Calendly', 'Acuity', 'HubSpot Meetings', 'Microsoft Bookings',
                    'Cal.com', 'Google Calendar only', 'Outlook only', 'None'
                  ].map(tool => (
                    <button
                      key={tool}
                      type="button"
                      onClick={() => toggleArrayField('scheduling', tool)}
                      className={`p-3 text-sm text-left border-2 rounded-lg transition-all ${
                        formData.scheduling.includes(tool)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {tool}
                    </button>
                  ))}
                </div>
              </div>

              {/* Other Tools */}
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Any other important tools you use?</label>
                <textarea
                  value={formData.otherTools}
                  onChange={(e) => updateField('otherTools', e.target.value)}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  rows={3}
                  placeholder="E.g., CRM systems, industry-specific software, billing tools, etc."
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Pain Points */}
        {currentStep === 4 && (
          <div className="bg-white rounded-xl border border-stone-200 p-8">
            <h2 className="text-xl font-semibold text-stone-800 mb-2">Current Challenges</h2>
            <p className="text-stone-500 mb-8">Help us understand where you're struggling and what's taking up too much time.</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">What are your biggest challenges? * (Select all that apply)</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'time-admin', label: 'Too much time on administrative tasks' },
                    { value: 'document-management', label: 'Document organization & retrieval' },
                    { value: 'client-communication', label: 'Client communication & follow-ups' },
                    { value: 'data-entry', label: 'Manual data entry across systems' },
                    { value: 'reporting', label: 'Generating reports & insights' },
                    { value: 'deadline-tracking', label: 'Tracking deadlines & tasks' },
                    { value: 'onboarding', label: 'Client/employee onboarding' },
                    { value: 'billing', label: 'Billing & invoicing' },
                    { value: 'knowledge-sharing', label: 'Knowledge sharing across team' },
                    { value: 'staying-current', label: 'Staying current with industry changes' },
                    { value: 'scaling', label: 'Scaling without adding headcount' },
                    { value: 'other', label: 'Other' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => toggleArrayField('biggestChallenges', option.value)}
                      className={`p-4 text-left border-2 rounded-lg transition-all ${
                        formData.biggestChallenges.includes(option.value)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-sm text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
                {formData.biggestChallenges.includes('other') && (
                  <input
                    type="text"
                    value={formData.otherChallenge}
                    onChange={(e) => updateField('otherChallenge', e.target.value)}
                    className="w-full mt-3 px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="Please describe your other challenges..."
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  What tasks take up the most time in your day-to-day operations?
                </label>
                <textarea
                  value={formData.timeWasters}
                  onChange={(e) => updateField('timeWasters', e.target.value)}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  rows={4}
                  placeholder="E.g., 'I spend 2 hours every day sorting through emails and creating follow-up tasks...'"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">What's your current experience with AI tools?</label>
                <div className="space-y-2">
                  {[
                    { value: 'none', label: "Haven't used AI tools yet" },
                    { value: 'basic', label: 'Used ChatGPT or similar occasionally' },
                    { value: 'moderate', label: 'Regularly use AI tools (ChatGPT, Copilot, etc.)' },
                    { value: 'advanced', label: 'Have integrated AI into some workflows' },
                    { value: 'expert', label: 'Extensive AI integration already in place' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('aiExperience', option.value)}
                      className={`w-full p-4 text-left border-2 rounded-lg transition-all ${
                        formData.aiExperience === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-sm text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {formData.aiExperience && formData.aiExperience !== 'none' && (
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    Which AI tools have you used?
                  </label>
                  <input
                    type="text"
                    value={formData.aiToolsUsed}
                    onChange={(e) => updateField('aiToolsUsed', e.target.value)}
                    className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="E.g., ChatGPT, Claude, Microsoft Copilot, Harvey AI, etc."
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Step 5: Goals & Budget */}
        {currentStep === 5 && (
          <div className="bg-white rounded-xl border border-stone-200 p-8">
            <h2 className="text-xl font-semibold text-stone-800 mb-2">Goals & Timeline</h2>
            <p className="text-stone-500 mb-8">What are you hoping to achieve, and when do you need to get there?</p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">What are your primary goals? * (Select all that apply)</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'save-time', label: 'Save time on repetitive tasks' },
                    { value: 'improve-accuracy', label: 'Improve accuracy & reduce errors' },
                    { value: 'scale-operations', label: 'Scale operations without adding staff' },
                    { value: 'better-insights', label: 'Get better insights from data' },
                    { value: 'client-experience', label: 'Improve client experience' },
                    { value: 'competitive-advantage', label: 'Gain competitive advantage' },
                    { value: 'reduce-costs', label: 'Reduce operational costs' },
                    { value: 'employee-satisfaction', label: 'Improve employee satisfaction' },
                    { value: 'other', label: 'Other' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => toggleArrayField('primaryGoals', option.value)}
                      className={`p-4 text-left border-2 rounded-lg transition-all ${
                        formData.primaryGoals.includes(option.value)
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-sm text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
                {formData.primaryGoals.includes('other') && (
                  <input
                    type="text"
                    value={formData.otherGoal}
                    onChange={(e) => updateField('otherGoal', e.target.value)}
                    className="w-full mt-3 px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    placeholder="Please describe your other goals..."
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Implementation Timeline *</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'asap', label: 'As soon as possible' },
                    { value: '1-3-months', label: '1-3 months' },
                    { value: '3-6-months', label: '3-6 months' },
                    { value: '6-12-months', label: '6-12 months' },
                    { value: 'exploring', label: 'Just exploring options' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('timeline', option.value)}
                      className={`p-4 text-left border-2 rounded-lg transition-all ${
                        formData.timeline === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-sm text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Monthly Budget Range (Optional)</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'under-1k', label: 'Under $1,000' },
                    { value: '1k-3k', label: '$1,000 - $3,000' },
                    { value: '3k-5k', label: '$3,000 - $5,000' },
                    { value: '5k-10k', label: '$5,000 - $10,000' },
                    { value: '10k+', label: '$10,000+' },
                    { value: 'not-sure', label: 'Not sure yet' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('budget', option.value)}
                      className={`p-4 text-center border-2 rounded-lg transition-all ${
                        formData.budget === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-sm text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-3">Are you the decision maker for this project?</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'yes', label: 'Yes, I make the final decision' },
                    { value: 'part', label: 'Part of the decision team' },
                    { value: 'no', label: 'No, I will recommend to decision maker' },
                  ].map(option => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => updateField('decisionMaker', option.value)}
                      className={`p-4 text-center border-2 rounded-lg transition-all ${
                        formData.decisionMaker === option.value
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="text-sm text-stone-800">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">
                  Anything else you'd like us to know?
                </label>
                <textarea
                  value={formData.additionalNotes}
                  onChange={(e) => updateField('additionalNotes', e.target.value)}
                  className="w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  rows={4}
                  placeholder="Any specific questions, concerns, or context that would help us prepare for our conversation..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {submitError && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-red-800">Submission Failed</p>
                <p className="text-sm text-red-600 mt-1">{submitError}</p>
                <p className="text-sm text-red-600 mt-2">
                  You can also email us directly at{' '}
                  <a href="mailto:mariella@offsetmy.ai" className="underline">mariella@offsetmy.ai</a>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <button
            type="button"
            onClick={() => setCurrentStep(prev => prev - 1)}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              currentStep === 1
                ? 'text-stone-300 cursor-not-allowed'
                : 'text-stone-600 hover:text-stone-800 hover:bg-stone-100'
            }`}
          >
            ← Previous
          </button>

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!canProceed()}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                canProceed()
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }`}
            >
              Continue →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canProceed() || isSubmitting}
              className={`px-8 py-3 rounded-lg font-medium transition-all ${
                canProceed() && !isSubmitting
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }`}
            >
              {isSubmitting ? 'Submitting...' : 'Submit & Schedule Call'}
            </button>
          )}
        </div>

        {/* Step Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {[1, 2, 3, 4, 5].map(step => (
            <button
              key={step}
              onClick={() => step < currentStep && setCurrentStep(step)}
              className={`w-2 h-2 rounded-full transition-all ${
                step === currentStep
                  ? 'bg-emerald-600 w-8'
                  : step < currentStep
                  ? 'bg-emerald-300 cursor-pointer hover:bg-emerald-400'
                  : 'bg-stone-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default OnboardingForm
