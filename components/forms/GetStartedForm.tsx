'use client'

import { useState, useRef } from 'react'

export default function GetStartedForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [usTaxpayer, setUsTaxpayer] = useState<string>('')
  const [isIneligible, setIsIneligible] = useState(false)
  const [ageRange, setAgeRange] = useState<string>('')
  const [retirementAccounts, setRetirementAccounts] = useState<string>('')
  const [planInterest, setPlanInterest] = useState<string>('')

  const validateField = (name: string, value: string): string => {
    if (!value || value.trim() === '') {
      return 'This field is required'
    }
    return ''
  }

  const validateForm = (formData: FormData): Record<string, string> => {
    const newErrors: Record<string, string> = {}

    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const ageRange = formData.get('age_range') as string
    const usTaxpayerValue = formData.get('us_taxpayer') as string
    const retirementAccounts = formData.get('retirement_accounts') as string
    const planInterest = formData.get('plan_interest') as string

    if (!name || name.trim() === '') {
      newErrors.name = 'Full name is required'
    }

    if (!email || email.trim() === '') {
      newErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!ageRange) {
      newErrors.age_range = 'Please select an age range'
    }

    if (!usTaxpayerValue) {
      newErrors.us_taxpayer = 'Please select an option'
    }

    if (!retirementAccounts) {
      newErrors.retirement_accounts = 'Please select an option'
    }

    if (!planInterest) {
      newErrors.plan_interest = 'Please select an option'
    }

    return newErrors
  }

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setResult({ type: null, message: '' })
    setErrors({})
    setIsIneligible(false)

    const formData = new FormData(event.currentTarget)
    const validationErrors = validateForm(formData)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setIsSubmitting(false)
      return
    }

    const usTaxpayerValue = formData.get('us_taxpayer') as string

    // Check eligibility - if not a U.S. taxpayer, don't submit
    if (usTaxpayerValue !== 'Yes') {
      setIsIneligible(true)
      setResult({
        type: 'error',
        message: 'Right now Athenic is only available to U.S. taxpayers eligible to open a U.S. IRA. We can\'t get you started yet.',
      })
      setIsSubmitting(false)
      return
    }

    // Build FormData for Web3Forms
    const web3FormData = new FormData()
    web3FormData.append('access_key', 'b59fde71-5887-404e-8270-573dde1d884f')
    web3FormData.append('subject', 'New Get Started submission from Athenic site')
    
    // Append all form fields
    formData.forEach((value, key) => {
      if (value) {
        web3FormData.append(key, value.toString())
      }
    })

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: web3FormData,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      if (data.success) {
        setResult({ 
          type: 'success', 
          message: 'Thanks for getting started. We\'ll review your details and reach out soon.' 
        })
        // Clear the form
        if (formRef.current) {
          formRef.current.reset()
        }
        setUsTaxpayer('')
        setAgeRange('')
        setRetirementAccounts('')
        setPlanInterest('')
        setIsIneligible(false)
      } else {
        setResult({
          type: 'error',
          message: data.message || 'Something went wrong submitting the form. Please try again.',
        })
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setResult({
        type: 'error',
        message: 'Something went wrong submitting the form. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // If form was successfully submitted, only show success message
  if (result.type === 'success') {
    return (
      <div
        className="rounded-md p-6 border bg-green-500/10 border-green-500/50 text-green-400 transition-all duration-200"
      >
        <div className="flex items-start gap-3">
          <svg
            className="w-6 h-6 mt-0.5 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div>
            <p className="text-base font-semibold mb-1">Application Submitted!</p>
            <p className="text-sm">{result.message}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-6">
      {/* Full Name Field */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
          Full name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className={`w-full px-4 py-3 rounded-md bg-white/5 border ${
            errors.name ? 'border-red-500/50' : 'border-white/10'
          } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-white/20`}
          placeholder="Your full name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-400">{errors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
          Email address <span className="text-red-400">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className={`w-full px-4 py-3 rounded-md bg-white/5 border ${
            errors.email ? 'border-red-500/50' : 'border-white/10'
          } text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-white/20`}
          placeholder="your.email@example.com"
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-400">{errors.email}</p>
        )}
      </div>

      {/* Telegram Handle Field */}
      <div>
        <label htmlFor="telegram" className="block text-sm font-medium text-gray-300 mb-2">
          Telegram handle <span className="text-gray-500 text-xs">(optional)</span>
        </label>
        <input
          type="text"
          id="telegram"
          name="telegram"
          className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 hover:border-white/20"
          placeholder="@username"
        />
      </div>

      {/* Age Range Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">
          How old are you? <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {['18–24', '25–34', '35–44', '45–54', '55–64', '65+', 'Prefer not to say'].map((age) => (
            <label
              key={age}
              className={`flex items-center px-4 py-3 rounded-md border cursor-pointer transition-all duration-200 ${
                errors.age_range
                  ? 'border-red-500/50'
                  : ageRange === age
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="age_range"
                value={age}
                checked={ageRange === age}
                onChange={(e) => {
                  setAgeRange(e.target.value)
                  setErrors((prev) => ({ ...prev, age_range: '' }))
                }}
                className="w-4 h-4 text-primary-500 focus:outline-none border-gray-500/30 bg-gray-900/70 checked:bg-primary-500 checked:border-primary-500"
              />
              <span className={`ml-3 text-sm ${ageRange === age ? 'text-white font-medium' : 'text-gray-300'}`}>{age}</span>
            </label>
          ))}
        </div>
        {errors.age_range && (
          <p className="mt-1 text-sm text-red-400">{errors.age_range}</p>
        )}
      </div>

      {/* U.S. Taxpayer Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">
          Are you currently a U.S. taxpayer eligible to open a U.S. IRA? <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          {['Yes', 'No'].map((option) => (
            <label
              key={option}
              className={`flex items-center px-4 py-3 rounded-md border cursor-pointer transition-all duration-200 ${
                errors.us_taxpayer
                  ? 'border-red-500/50'
                  : usTaxpayer === option
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="us_taxpayer"
                value={option}
                checked={usTaxpayer === option}
                onChange={(e) => {
                  setUsTaxpayer(e.target.value)
                  setIsIneligible(false)
                  setErrors((prev) => ({ ...prev, us_taxpayer: '' }))
                }}
                className="w-4 h-4 text-primary-500 focus:outline-none border-gray-500/30 bg-gray-900/70 checked:bg-primary-500 checked:border-primary-500"
              />
              <span className={`ml-3 text-sm ${usTaxpayer === option ? 'text-white font-medium' : 'text-gray-300'}`}>{option}</span>
            </label>
          ))}
        </div>
        {errors.us_taxpayer && (
          <p className="mt-1 text-sm text-red-400">{errors.us_taxpayer}</p>
        )}
        {usTaxpayer === 'No' && (
          <div className="mt-3 p-3 rounded-md bg-yellow-500/10 border border-yellow-500/50">
            <p className="text-sm text-yellow-400">
              Right now Athenic is only available to U.S. taxpayers eligible to open a U.S. IRA. We can't get you started yet.
            </p>
          </div>
        )}
      </div>

      {/* Existing Retirement Accounts Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-3">
          Which retirement accounts do you currently have? <span className="text-red-400">*</span>
        </label>
        <div className="space-y-2">
          {[
            'IRA only',
            '401(k) / employer plan only',
            'Both IRA and 401(k) / employer plan',
            'Neither yet',
            'Not sure',
          ].map((option) => (
            <label
              key={option}
              className={`flex items-center px-4 py-3 rounded-md border cursor-pointer transition-all duration-200 ${
                errors.retirement_accounts
                  ? 'border-red-500/50'
                  : retirementAccounts === option
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="retirement_accounts"
                value={option}
                checked={retirementAccounts === option}
                onChange={(e) => {
                  setRetirementAccounts(e.target.value)
                  setErrors((prev) => ({ ...prev, retirement_accounts: '' }))
                }}
                className="w-4 h-4 text-primary-500 focus:outline-none border-gray-500/30 bg-gray-900/70 checked:bg-primary-500 checked:border-primary-500"
              />
              <span className={`ml-3 text-sm ${retirementAccounts === option ? 'text-white font-medium' : 'text-gray-300'}`}>{option}</span>
            </label>
          ))}
        </div>
        {errors.retirement_accounts && (
          <p className="mt-1 text-sm text-red-400">{errors.retirement_accounts}</p>
        )}
      </div>

      {/* Plan Interest Field */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">
          Which Athenic plan are you most interested in? <span className="text-red-400">*</span>
        </label>
        <p className="text-xs text-gray-500 mb-3">
          This isn't binding — it just helps us understand where you fit.
        </p>
        <div className="space-y-2">
          {['Core (single-chain)', 'Pro (multi-chain)', 'Not sure yet'].map((option) => (
            <label
              key={option}
              className={`flex items-center px-4 py-3 rounded-md border cursor-pointer transition-all duration-200 ${
                errors.plan_interest
                  ? 'border-red-500/50'
                  : planInterest === option
                  ? 'border-primary-500 bg-primary-500/10'
                  : 'border-white/10 hover:border-white/20 bg-white/5'
              }`}
            >
              <input
                type="radio"
                name="plan_interest"
                value={option}
                checked={planInterest === option}
                onChange={(e) => {
                  setPlanInterest(e.target.value)
                  setErrors((prev) => ({ ...prev, plan_interest: '' }))
                }}
                className="w-4 h-4 text-primary-500 focus:outline-none border-gray-500/30 bg-gray-900/70 checked:bg-primary-500 checked:border-primary-500"
              />
              <span className={`ml-3 text-sm ${planInterest === option ? 'text-white font-medium' : 'text-gray-300'}`}>{option}</span>
            </label>
          ))}
        </div>
        {errors.plan_interest && (
          <p className="mt-1 text-sm text-red-400">{errors.plan_interest}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || isIneligible || usTaxpayer === 'No'}
        className="w-full rounded-md bg-gradient-to-r from-primary-600 to-accent-600 px-8 py-4 text-lg font-semibold text-white hover:from-primary-500 hover:to-accent-500 transition-all duration-200 transform hover:scale-[1.02] shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <svg
              className="animate-spin h-5 w-5 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <span>Submitting…</span>
          </>
        ) : (
          'Submit Application'
        )}
      </button>

      {/* Error Message */}
      {result.type === 'error' && (
        <div
          className="rounded-md p-4 border bg-red-500/10 border-red-500/50 text-red-400 transition-all duration-200"
        >
          <div className="flex items-start gap-3">
            <svg
              className="w-5 h-5 mt-0.5 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-sm font-medium">{result.message}</p>
          </div>
        </div>
      )}
    </form>
  )
}

