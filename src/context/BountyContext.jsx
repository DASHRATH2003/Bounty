// c:\Users\dashrath\Downloads\Bountyassignment\Bounty\src\context\BountyContext.jsx
import React, { createContext, useContext, useMemo, useState, useCallback } from 'react'

// Create context with better error handling
const BountyContext = createContext(null)

// Enhanced initial data structure with better defaults
const initialData = {
  title: '',
  description: '',
  projectTitle: '',
  type: '',
  dominant_core: '',
  mode: 'digital',
  location: '',
  reward: { 
    currency: 'USD', 
    amount: '', 
    winners: 1 
  },
  timeline: {
    expiration_date: '',
    estimated_completion: { 
      days: 0, 
      hours: 0, 
      minutes: 0 
    },
  },
  hasImpactCertificate: false,
  impactBriefMessage: '',
  sdgs: [],
  has_backer: false,
  backer: { 
    name: '', 
    logoType: 'url', 
    logo: '', 
    logoFile: null, 
    message: '' 
  },
  terms_accepted: false,
}

// Enhanced validation with better error messages and patterns
const validationRules = {
  projectTitle: {
    required: true,
    minLength: 3,
    maxLength: 100,
    message: 'Project title must be between 3 and 100 characters'
  },
  title: {
    required: true,
    minLength: 5,
    maxLength: 40,
    message: 'Bounty title must be between 5 and 40 characters'
  },
  description: {
    required: true,
    minLength: 20,
    maxLength: 1000,
    message: 'Description must be between 20 and 1000 characters'
  },
  type: {
    required: true,
    message: 'Please select a bounty type'
  },
  dominant_core: {
    required: true,
    message: 'Please select a dominant impact core'
  },
  location: {
    conditional: (data) => data.mode === 'physical',
    message: 'Location is required for physical bounties'
  }
}

// Enhanced validation functions with better error handling
function validateBasics(data) {
  const errors = {}
  
  // Project Title validation
  if (!data.projectTitle?.trim()) {
    errors.projectTitle = 'Project title is required'
  } else if (data.projectTitle.trim().length < validationRules.projectTitle.minLength) {
    errors.projectTitle = `Project title must be at least ${validationRules.projectTitle.minLength} characters`
  } else if (data.projectTitle.trim().length > validationRules.projectTitle.maxLength) {
    errors.projectTitle = `Project title must be less than ${validationRules.projectTitle.maxLength} characters`
  }

  // Bounty Title validation
  if (!data.title?.trim()) {
    errors.title = 'Bounty title is required'
  } else if (data.title.trim().length < validationRules.title.minLength) {
    errors.title = `Bounty title must be at least ${validationRules.title.minLength} characters`
  } else if (data.title.trim().length > validationRules.title.maxLength) {
    errors.title = `Bounty title must be less than ${validationRules.title.maxLength} characters`
  }

  // Description validation
  if (!data.description?.trim()) {
    errors.description = 'Bounty description is required'
  } else if (data.description.trim().length < validationRules.description.minLength) {
    errors.description = `Description must be at least ${validationRules.description.minLength} characters`
  } else if (data.description.trim().length > validationRules.description.maxLength) {
    errors.description = `Description must be less than ${validationRules.description.maxLength} characters`
  }

  // Type validation
  if (!data.type) {
    errors.type = 'Please select a bounty type'
  }

  // Dominant Core validation
  if (!data.dominant_core) {
    errors.dominant_core = 'Please select a dominant impact core'
  }

  // Mode validation
  if (!data.mode) {
    errors.mode = 'Please select a bounty mode'
  }

  // Conditional location validation
  if (data.mode === 'physical' && !data.location?.trim()) {
    errors.location = 'Location is required for physical bounties'
  }

  return errors
}

function validateRewards(data) {
  const errors = {}
  
  // Currency validation
  if (!data.reward?.currency) {
    errors.currency = 'Currency is required'
  }

  // Amount validation
  const amount = Number(data.reward?.amount)
  if (!data.reward?.amount || data.reward.amount.trim() === '') {
    errors.amount = 'Reward amount is required'
  } else if (isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be a number greater than 0'
  } else if (amount > 1000000) {
    errors.amount = 'Amount cannot exceed 1,000,000'
  }

  // Winners validation
  const winners = Number(data.reward?.winners)
  if (!data.reward?.winners || data.reward.winners.toString().trim() === '') {
    errors.winners = 'Number of winners is required'
  } else if (isNaN(winners) || winners < 1) {
    errors.winners = 'Winners must be at least 1'
  } else if (winners > 100) {
    errors.winners = 'Winners cannot exceed 100'
  } else if (!Number.isInteger(winners)) {
    errors.winners = 'Winners must be a whole number'
  }

  // Expiration date validation
  if (!data.timeline?.expiration_date) {
    errors.expiration_date = 'Expiration date is required'
  } else {
    const expirationDate = new Date(data.timeline.expiration_date)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    if (expirationDate < today) {
      errors.expiration_date = 'Expiration date cannot be in the past'
    }
  }

  // Estimated completion validation
  const { days, hours, minutes } = data.timeline?.estimated_completion || {}
  const totalDays = Number(days)
  const totalHours = Number(hours)
  const totalMinutes = Number(minutes)

  if (isNaN(totalDays) || totalDays < 0) {
    errors.days = 'Days must be 0 or more'
  } else if (totalDays > 365) {
    errors.days = 'Days cannot exceed 365'
  }

  if (isNaN(totalHours) || totalHours < 0) {
    errors.hours = 'Hours must be 0 or more'
  } else if (totalHours > 23) {
    errors.hours = 'Hours cannot exceed 23'
  }

  if (isNaN(totalMinutes) || totalMinutes < 0) {
    errors.minutes = 'Minutes must be 0 or more'
  } else if (totalMinutes > 59) {
    errors.minutes = 'Minutes cannot exceed 59'
  }

  // Total time validation - at least some time should be specified
  if (totalDays === 0 && totalHours === 0 && totalMinutes === 0) {
    errors.days = 'Please specify estimated completion time'
  }

  // Impact certificate validation
  if (data.hasImpactCertificate && !data.impactBriefMessage?.trim()) {
    errors.impactBriefMessage = 'Impact brief is required when impact certificate is enabled'
  } else if (data.hasImpactCertificate && data.impactBriefMessage?.trim().length < 10) {
    errors.impactBriefMessage = 'Impact brief must be at least 10 characters'
  }

  return errors
}

function validateBacker(data) {
  const errors = {}
  
  // Backer validation (conditional)
  if (data.has_backer) {
    if (!data.backer?.name?.trim()) {
      errors.backer_name = 'Backer name is required'
    } else if (data.backer.name.trim().length < 2) {
      errors.backer_name = 'Backer name must be at least 2 characters'
    }

    if (data.backer?.logoType === 'url') {
      if (!data.backer?.logo?.trim()) {
        errors.backer_logo = 'Backer logo URL is required'
      } else {
        // Basic URL validation
        try {
          new URL(data.backer.logo)
        } catch {
          errors.backer_logo = 'Please enter a valid URL'
        }
      }
    } else if (data.backer?.logoType === 'file') {
      if (!data.backer?.logoFile) {
        errors.backer_logo = 'Please upload a logo file'
      } else {
        // Basic file type validation
        const allowedTypes = ['image/jpeg', 'image/png', 'image/svg+xml', 'image/gif']
        if (!allowedTypes.includes(data.backer.logoFile.type)) {
          errors.backer_logo = 'Please upload a valid image (JPEG, PNG, SVG, GIF)'
        }
        
        // File size validation (5MB max)
        if (data.backer.logoFile.size > 5 * 1024 * 1024) {
          errors.backer_logo = 'File size must be less than 5MB'
        }
      }
    }
  }

  // Terms validation
  if (!data.terms_accepted) {
    errors.terms = 'You must accept the terms and conditions to continue'
  }

  return errors
}

// Enhanced data transformation for submission
function transformBountyData(data) {
  const payload = {
    title: data.title?.trim() || '',
    description: data.description?.trim() || '',
    projectTitle: data.projectTitle?.trim() || '',
    type: data.type || '',
    dominant_core: data.dominant_core || '',
    mode: data.mode || 'digital',
    reward: {
      currency: data.reward?.currency || 'USD',
      amount: Number(data.reward?.amount) || 0,
      winners: Number(data.reward?.winners) || 1,
    },
    timeline: {
      expiration_date: data.timeline?.expiration_date 
        ? new Date(data.timeline.expiration_date).toISOString()
        : new Date().toISOString(),
      estimated_completion: {
        days: Number(data.timeline?.estimated_completion?.days || 0),
        hours: Number(data.timeline?.estimated_completion?.hours || 0),
        minutes: Number(data.timeline?.estimated_completion?.minutes || 0),
      },
    },
    hasImpactCertificate: Boolean(data.hasImpactCertificate),
    sdgs: Array.isArray(data.sdgs) ? data.sdgs : [],
    has_backer: Boolean(data.has_backer),
    terms_accepted: Boolean(data.terms_accepted),
    created_at: new Date().toISOString(),
    status: 'draft',
    bounty_id: `bounty_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  // Add conditional fields
  if (data.mode === 'physical' && data.location) {
    payload.location = data.location.trim()
  }

  if (data.hasImpactCertificate && data.impactBriefMessage) {
    payload.impactBriefMessage = data.impactBriefMessage.trim()
  }

  if (data.has_backer && data.backer) {
    payload.backer = {
      name: data.backer.name?.trim() || '',
      message: data.backer.message?.trim() || '',
    }

    // Handle logo based on type
    if (data.backer.logoType === 'url' && data.backer.logo) {
      payload.backer.logo = data.backer.logo.trim()
      payload.backer.logoType = 'url'
    } else if (data.backer.logoType === 'file' && data.backer.logoFile) {
      // In a real app, you would upload the file and get a URL
      payload.backer.logo = `file://${data.backer.logoFile.name}`
      payload.backer.logoType = 'file'
      payload.backer.logoFile = data.backer.logoFile
    }
  }

  return payload
}

export function BountyProvider({ children }) {
  const [data, setData] = useState(initialData)
  const [submissionState, setSubmissionState] = useState({
    isSubmitting: false,
    error: null,
    lastSubmitted: null
  })

  // Enhanced data setter with validation and logging
  const setBountyData = useCallback((updater) => {
    setData(prevData => {
      const newData = typeof updater === 'function' ? updater(prevData) : updater
      
      // Log changes for debugging (remove in production)
      if (process.env.NODE_ENV === 'development') {
        console.log('Bounty data updated:', newData)
      }
      
      return newData
    })
  }, [])

  // Reset form data
  const resetBountyData = useCallback(() => {
    setData(initialData)
    setSubmissionState({
      isSubmitting: false,
      error: null,
      lastSubmitted: null
    })
  }, [])

  // Enhanced step validation
  const isStepValid = useCallback((stepIndex) => {
    switch (stepIndex) {
      case 0:
        return Object.keys(validateBasics(data)).length === 0
      case 1:
        return Object.keys(validateRewards(data)).length === 0
      case 2:
        return Object.keys(validateBacker(data)).length === 0
      default:
        return false
    }
  }, [data])

  // Get step completion status
  const getStepStatus = useCallback((stepIndex) => {
    const isValid = isStepValid(stepIndex)
    const isTouched = stepIndex === 0 
      ? data.projectTitle || data.title || data.description
      : stepIndex === 1
      ? data.reward.amount || data.timeline.expiration_date
      : data.terms_accepted || data.has_backer

    return {
      isValid,
      isTouched,
      isComplete: isValid,
      errors: stepIndex === 0 ? validateBasics(data) 
            : stepIndex === 1 ? validateRewards(data) 
            : validateBacker(data)
    }
  }, [data, isStepValid])

  // Enhanced submission with async handling
  const submitBounty = useCallback(async () => {
    setSubmissionState(prev => ({ ...prev, isSubmitting: true, error: null }))
    
    try {
      // Validate all steps before submission
      const basicsErrors = validateBasics(data)
      const rewardsErrors = validateRewards(data)
      const backerErrors = validateBacker(data)
      
      const allErrors = { ...basicsErrors, ...rewardsErrors, ...backerErrors }
      
      if (Object.keys(allErrors).length > 0) {
        throw new Error('Please fix all validation errors before submitting')
      }

      const payload = transformBountyData(data)
      
      // Simulate API call
      const result = await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate random failure (10% chance)
          if (Math.random() < 0.1) {
            reject(new Error('Network error: Failed to create bounty. Please try again.'))
          } else {
            resolve(payload)
          }
        }, 1500)
      })

      setSubmissionState({
        isSubmitting: false,
        error: null,
        lastSubmitted: new Date().toISOString()
      })

      return result

    } catch (error) {
      setSubmissionState(prev => ({
        ...prev,
        isSubmitting: false,
        error: error.message
      }))
      throw error
    }
  }, [data])

  // Get form statistics
  const getFormStats = useCallback(() => {
    const totalFields = 15 // Approximate count of main fields
    const completedFields = [
      data.projectTitle?.trim(),
      data.title?.trim(),
      data.description?.trim(),
      data.type,
      data.dominant_core,
      data.mode,
      data.mode === 'physical' ? data.location?.trim() : true,
      data.reward.currency,
      data.reward.amount,
      data.reward.winners,
      data.timeline.expiration_date,
      data.timeline.estimated_completion.days || data.timeline.estimated_completion.hours || data.timeline.estimated_completion.minutes,
      data.terms_accepted,
    ].filter(Boolean).length

    return {
      completedFields,
      totalFields,
      completionPercentage: Math.round((completedFields / totalFields) * 100)
    }
  }, [data])

  const value = useMemo(() => ({
    // Data management
    data,
    setData: setBountyData,
    resetData: resetBountyData,
    
    // Validation
    validateBasics: () => validateBasics(data),
    validateRewards: () => validateRewards(data),
    validateBacker: () => validateBacker(data),
    
    // Step management
    isStepValid,
    getStepStatus,
    
    // Submission
    submitBounty,
    submissionState,
    
    // Analytics
    getFormStats,
    
    // Utilities
    isFormComplete: isStepValid(0) && isStepValid(1) && isStepValid(2),
    
  }), [data, setBountyData, resetBountyData, isStepValid, getStepStatus, submitBounty, submissionState, getFormStats])

  return (
    <BountyContext.Provider value={value}>
      {children}
    </BountyContext.Provider>
  )
}

// Enhanced hook with error boundary
export function useBounty() {
  const context = useContext(BountyContext)
  
  if (!context) {
    throw new Error('useBounty must be used within a BountyProvider')
  }
  
  return context
}

// Helper hook for specific bounty operations
export function useBountyStep(stepIndex) {
  const { getStepStatus, isStepValid, data } = useBounty()
  
  return useMemo(() => ({
    status: getStepStatus(stepIndex),
    isValid: isStepValid(stepIndex),
    data: data,
    progress: getStepStatus(stepIndex).isComplete ? 100 : 0
  }), [getStepStatus, isStepValid, stepIndex, data])
}