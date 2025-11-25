// c:\Users\dashrath\Downloads\Bountyassignment\Bounty\src\App\Wizard.jsx
import React, { useMemo, useState } from 'react'
import { useBounty } from '../context/BountyContext.jsx'

const steps = [
  { id: 0, name: 'Basics', icon: '📝' },
  { id: 1, name: 'Rewards', icon: '💰' },
  { id: 2, name: 'Backer', icon: '👤' }
]

const sdgOptions = [
  'No Poverty', 'Zero Hunger', 'Good Health', 'Quality Education',
  'Gender Equality', 'Clean Water & Sanitation', 'Affordable Clean Energy',
]

function Label({ children, required }) {
  return (
    <div className="flex items-center gap-1 text-sm font-semibold text-gray-800 mb-2">
      {children}
      {required && <span className="text-red-500">*</span>}
    </div>
  )
}

function Input({ label, value, onChange, type = 'text', placeholder, error, required = false }) {
  return (
    <div className="mb-6">
      <Label required={required}>{label}</Label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition-all duration-200 ${
          error 
            ? 'border-red-500 bg-red-50 focus:border-red-500' 
            : 'border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
        }`}
      />
      {error ? <div className="text-sm text-red-600 mt-2 flex items-center gap-1">
        <span>⚠</span> {error}
      </div> : null}
    </div>
  )
}

function Textarea({ label, value, onChange, placeholder, error, required = false }) {
  return (
    <div className="mb-6">
      <Label required={required}>{label}</Label>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={4}
        className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition-all duration-200 resize-none ${
          error 
            ? 'border-red-500 bg-red-50 focus:border-red-500' 
            : 'border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
        }`}
      />
      {error ? <div className="text-sm text-red-600 mt-2 flex items-center gap-1">
        <span>⚠</span> {error}
      </div> : null}
    </div>
  )
}

function Select({ label, value, onChange, options, error, required = false }) {
  return (
    <div className="mb-6">
      <Label required={required}>{label}</Label>
      <select
        value={value}
        onChange={onChange}
        className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition-all duration-200 appearance-none bg-white ${
          error 
            ? 'border-red-500 bg-red-50 focus:border-red-500' 
            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
        }`}
      >
        <option value="">Select an option</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error ? <div className="text-sm text-red-600 mt-2 flex items-center gap-1">
        <span>⚠</span> {error}
      </div> : null}
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 mb-6 cursor-pointer group">
      <div className="relative inline-flex items-center">
        <input 
          type="checkbox" 
          checked={checked} 
          onChange={onChange} 
          className="peer sr-only" 
        />
        <div className="h-7 w-12 rounded-full bg-gray-300 peer-checked:bg-green-500 transition-all duration-200 group-hover:shadow-md" />
        <div className="absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-lg transition-all duration-200 peer-checked:left-6" />
      </div>
      <span className="text-sm font-semibold text-gray-800 group-hover:text-gray-900">{label}</span>
    </label>
  )
}

function RadioGroup({ label, value, onChange, options, required = false }) {
  return (
    <div className="mb-6">
      <Label required={required}>{label}</Label>
      <div className="flex gap-6">
        {options.map((o) => (
          <label key={o.value} className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input
                type="radio"
                name={label}
                value={o.value}
                checked={value === o.value}
                onChange={(e) => onChange(e.target.value)}
                className="peer sr-only"
              />
              <div className="h-5 w-5 rounded-full border-2 border-gray-300 peer-checked:border-blue-500 flex items-center justify-center transition-all duration-200 group-hover:border-gray-400">
                <div className="h-2 w-2 rounded-full bg-blue-500 scale-0 peer-checked:scale-100 transition-transform duration-200" />
              </div>
            </div>
            <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">{o.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

function Sidebar({ current, onNavigate, maxAllowed }) {
  return (
    <div className="w-80 bg-gradient-to-b from-blue-50 to-indigo-50 min-h-screen p-6 border-r border-blue-100">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Create Bounty</h1>
        <p className="text-gray-600 text-sm mt-2">Fill in the details to create your bounty</p>
      </div>
      
      <div className="space-y-3">
        {steps.map((s, i) => {
          const active = i === current
          const completed = i < current
          const allowed = i <= maxAllowed
          
          return (
            <div
              key={s.id}
              onClick={() => (allowed ? onNavigate(i) : null)}
              className={`relative p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                active 
                  ? 'bg-white shadow-lg border-2 border-blue-500 transform scale-105' 
                  : completed
                    ? 'bg-green-50 border-2 border-green-200 hover:bg-green-100'
                    : allowed
                      ? 'bg-white border-2 border-gray-100 hover:border-gray-200 hover:shadow-md'
                      : 'bg-gray-50 border-2 border-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg ${
                  active 
                    ? 'bg-blue-500 text-white' 
                    : completed
                      ? 'bg-green-500 text-white'
                      : allowed
                        ? 'bg-gray-200 text-gray-600'
                        : 'bg-gray-100 text-gray-400'
                }`}>
                  {completed ? '✓' : s.icon}
                </div>
                <div className="flex-1">
                  <div className={`font-semibold ${
                    active ? 'text-blue-700' : 
                    completed ? 'text-green-700' : 
                    allowed ? 'text-gray-800' : 'text-gray-400'
                  }`}>
                    {s.name}
                  </div>
                  <div className={`text-xs mt-1 ${
                    active ? 'text-blue-600' : 
                    completed ? 'text-green-600' : 
                    allowed ? 'text-gray-500' : 'text-gray-400'
                  }`}>
                    {completed ? 'Completed' : active ? 'Current step' : allowed ? 'Click to navigate' : 'Complete previous steps'}
                  </div>
                </div>
              </div>
              
              {active && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
              )}
            </div>
          )
        })}
      </div>
      
      <div className="mt-8 p-4 bg-white rounded-xl border border-blue-100">
        <h3 className="font-semibold text-gray-800 mb-2">Progress</h3>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${((current + 1) / steps.length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-gray-600 mt-2">
          Step {current + 1} of {steps.length}
        </p>
      </div>
    </div>
  )
}

function StepBasics() {
  const { data, setData, validateBasics } = useBounty()
  const errors = validateBasics()
  const types = ['Content', 'Design', 'Development', 'Marketing', 'Other']
  const cores = ['Water', 'Earth', 'Social', 'Energy']
  
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Basic Details</h2>
        <p className="text-gray-600">Start with the fundamental information about your bounty</p>
      </div>
      
      <div className="space-y-1">
        <Input
          label="Project Title"
          value={data.projectTitle}
          onChange={(e) => setData((p) => ({ ...p, projectTitle: e.target.value }))}
          placeholder="Enter your project name"
          error={errors.projectTitle}
          required
        />
        <Input
          label="Bounty Title"
          value={data.title}
          onChange={(e) => setData((p) => ({ ...p, title: e.target.value.slice(0, 40) }))}
          placeholder="Brief title (max 40 characters)"
          error={errors.title}
          required
        />
        <div className="text-xs text-gray-500 text-right mb-2">
          {data.title.length}/40 characters
        </div>
        <Textarea
          label="Bounty Description"
          value={data.description}
          onChange={(e) => setData((p) => ({ ...p, description: e.target.value }))}
          placeholder="Describe what needs to be done, requirements, and expectations..."
          error={errors.description}
          required
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Bounty Type"
            value={data.type}
            onChange={(e) => setData((p) => ({ ...p, type: e.target.value }))}
            options={types}
            error={errors.type}
            required
          />
          <Select
            label="Dominant Impact Core"
            value={data.dominant_core}
            onChange={(e) => setData((p) => ({ ...p, dominant_core: e.target.value }))}
            options={cores}
            error={errors.dominant_core}
            required
          />
        </div>
        
        <RadioGroup
          label="Bounty Mode"
          value={data.mode}
          onChange={(v) => setData((p) => ({ ...p, mode: v }))}
          options={[
            { label: 'Digital', value: 'digital' },
            { label: 'Physical', value: 'physical' },
          ]}
          required
        />
        
        {data.mode === 'physical' ? (
          <Input
            label="Location"
            value={data.location}
            onChange={(e) => setData((p) => ({ ...p, location: e.target.value }))}
            placeholder="City, Country"
            error={errors.location}
            required
          />
        ) : null}
      </div>
    </div>
  )
}

function SDGDropdown() {
  const { data, setData } = useBounty()
  const [open, setOpen] = useState(false)
  const selected = data.sdgs

  const toggleItem = (item) => {
    setData((p) => {
      const exists = p.sdgs.includes(item)
      return { ...p, sdgs: exists ? p.sdgs.filter((s) => s !== item) : [...p.sdgs, item] }
    })
  }

  return (
    <div className="mb-6 relative">
      <Label>SDGs (Sustainable Development Goals)</Label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-left bg-white hover:border-blue-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 flex items-center justify-between"
      >
        <span className={selected.length ? 'text-gray-800' : 'text-gray-500'}>
          {selected.length ? `${selected.length} selected` : 'Select SDGs'}
        </span>
        <span className={`transform transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      
      {open ? (
        <div className="absolute z-10 mt-2 w-full rounded-xl border border-gray-200 bg-white shadow-xl overflow-hidden">
          <div className="max-h-60 overflow-auto p-3">
            {sdgOptions.map((opt) => (
              <label key={opt} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-150">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={selected.includes(opt)}
                    onChange={() => toggleItem(opt)}
                    className="peer sr-only"
                  />
                  <div className="h-5 w-5 rounded border-2 border-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 flex items-center justify-center transition-all duration-200">
                    <svg className="h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <span className="text-sm font-medium text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
          <div className="p-3 border-t bg-gray-50">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              Confirm Selection
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function StepRewards() {
  const { data, setData, validateRewards } = useBounty()
  const errors = validateRewards()
  const currencies = ['USD', 'EUR', 'INR', 'GBP']
  const ec = data.timeline.estimated_completion

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Rewards & Timeline</h2>
        <p className="text-gray-600">Set the rewards and timeline for your bounty</p>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Reward Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select
            label="Currency"
            value={data.reward.currency}
            onChange={(e) => setData((p) => ({ ...p, reward: { ...p.reward, currency: e.target.value } }))}
            options={currencies}
            error={errors.currency}
            required
          />
          <Input
            label="Total Reward Amount"
            type="number"
            value={data.reward.amount}
            onChange={(e) => setData((p) => ({ ...p, reward: { ...p.reward, amount: e.target.value } }))}
            placeholder="0"
            error={errors.amount}
            required
          />
          <Input
            label="Number of Winners"
            type="number"
            value={data.reward.winners}
            onChange={(e) => setData((p) => ({ ...p, reward: { ...p.reward, winners: e.target.value } }))}
            placeholder="1"
            error={errors.winners}
            required
          />
        </div>
      </div>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Timeline</h3>
        <Input
          label="Expiration Date"
          type="date"
          value={data.timeline.expiration_date}
          onChange={(e) => setData((p) => ({ ...p, timeline: { ...p.timeline, expiration_date: e.target.value } }))}
          error={errors.expiration_date}
          required
        />
        
        <Label>Estimated Completion Time</Label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <input
              type="number"
              value={ec.days}
              onChange={(e) =>
                setData((p) => ({
                  ...p,
                  timeline: { ...p.timeline, estimated_completion: { ...p.timeline.estimated_completion, days: e.target.value } },
                }))
              }
              placeholder="0"
              className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition-all duration-200 ${
                errors.days 
                  ? 'border-red-500 bg-red-50 focus:border-red-500' 
                  : 'border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              }`}
            />
            <div className="text-xs text-gray-500 mt-2 text-center">Days</div>
            {errors.days ? <div className="text-sm text-red-600 mt-2">{errors.days}</div> : null}
          </div>
          <div>
            <input
              type="number"
              value={ec.hours}
              onChange={(e) =>
                setData((p) => ({
                  ...p,
                  timeline: { ...p.timeline, estimated_completion: { ...p.timeline.estimated_completion, hours: e.target.value } },
                }))
              }
              placeholder="0"
              className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition-all duration-200 ${
                errors.hours 
                  ? 'border-red-500 bg-red-50 focus:border-red-500' 
                  : 'border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              }`}
            />
            <div className="text-xs text-gray-500 mt-2 text-center">Hours</div>
            {errors.hours ? <div className="text-sm text-red-600 mt-2">{errors.hours}</div> : null}
          </div>
          <div>
            <input
              type="number"
              value={ec.minutes}
              onChange={(e) =>
                setData((p) => ({
                  ...p,
                  timeline: { ...p.timeline, estimated_completion: { ...p.timeline.estimated_completion, minutes: e.target.value } },
                }))
              }
              placeholder="0"
              className={`w-full rounded-xl border-2 px-4 py-3 outline-none transition-all duration-200 ${
                errors.minutes 
                  ? 'border-red-500 bg-red-50 focus:border-red-500' 
                  : 'border-gray-200 bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
              }`}
            />
            <div className="text-xs text-gray-500 mt-2 text-center">Minutes</div>
            {errors.minutes ? <div className="text-sm text-red-600 mt-2">{errors.minutes}</div> : null}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border-2 border-gray-100 p-6">
          <Toggle
            label="Include Impact Certificate?"
            checked={data.hasImpactCertificate}
            onChange={(e) => setData((p) => ({ ...p, hasImpactCertificate: e.target.checked }))}
          />
          {data.hasImpactCertificate ? (
            <Input
              label="Impact Brief Message"
              value={data.impactBriefMessage}
              onChange={(e) => setData((p) => ({ ...p, impactBriefMessage: e.target.value }))}
              placeholder="Describe the impact this bounty will create..."
              error={errors.impactBriefMessage}
              required
            />
          ) : null}
        </div>

        <SDGDropdown />
      </div>
    </div>
  )
}

function StepBacker() {
  const { data, setData, validateBacker } = useBounty()
  const errors = validateBacker()

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Backer Information</h2>
        <p className="text-gray-600">Add backer details and accept terms to complete</p>
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-8">
        <Toggle
          label="This bounty has a backer/sponsor"
          checked={data.has_backer}
          onChange={(e) => setData((p) => ({ ...p, has_backer: e.target.checked }))}
        />
        
        {data.has_backer ? (
          <div className="mt-6 space-y-6">
            <Input
              label="Backer Name"
              value={data.backer.name}
              onChange={(e) => setData((p) => ({ ...p, backer: { ...p.backer, name: e.target.value } }))}
              placeholder="Enter sponsor or organization name"
              error={errors.backer_name}
              required
            />
            
            <RadioGroup
              label="Logo Type"
              value={data.backer.logoType}
              onChange={(v) => setData((p) => ({ ...p, backer: { ...p.backer, logoType: v, logo: '', logoFile: null } }))}
              options={[
                { label: 'URL', value: 'url' },
                { label: 'Upload File', value: 'file' },
              ]}
              required
            />
            
            {data.backer.logoType === 'url' ? (
              <Input
                label="Backer Logo URL"
                value={data.backer.logo}
                onChange={(e) => setData((p) => ({ ...p, backer: { ...p.backer, logo: e.target.value } }))}
                placeholder="https://example.com/logo.png"
                error={errors.backer_logo}
                required
              />
            ) : data.backer.logoType === 'file' ? (
              <div className="mb-6">
                <Label required>Backer Logo File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-blue-500 transition-colors duration-200">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setData((p) => ({ ...p, backer: { ...p.backer, logoFile: e.target.files?.[0] || null } }))}
                    className="hidden"
                    id="logoFile"
                  />
                  <label htmlFor="logoFile" className="cursor-pointer">
                    <div className="text-4xl mb-2">📁</div>
                    <div className="font-medium text-gray-700 mb-1">Click to upload logo</div>
                    <div className="text-sm text-gray-500">PNG, JPG, SVG up to 5MB</div>
                  </label>
                </div>
                {errors.backer_logo ? <div className="text-sm text-red-600 mt-2">{errors.backer_logo}</div> : null}
              </div>
            ) : null}
            
            <Textarea
              label="Backer Message (Optional)"
              value={data.backer.message}
              onChange={(e) => setData((p) => ({ ...p, backer: { ...p.backer, message: e.target.value } }))}
              placeholder="Optional message from the backer..."
            />
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-2">👤</div>
            <p>No backer information needed</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border-2 border-gray-100 p-6">
        <label className="flex items-start gap-3 cursor-pointer group">
          <div className="relative mt-1">
            <input
              type="checkbox"
              checked={data.terms_accepted}
              onChange={(e) => setData((p) => ({ ...p, terms_accepted: e.target.checked }))}
              className="peer sr-only"
            />
            <div className="h-5 w-5 rounded border-2 border-gray-300 peer-checked:border-green-500 peer-checked:bg-green-500 flex items-center justify-center transition-all duration-200 group-hover:border-gray-400">
              <svg className="h-3 w-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <div className="flex-1">
            <span className="text-sm font-semibold text-gray-800">I accept the Terms & Conditions</span>
            <p className="text-xs text-gray-600 mt-1">By checking this, you agree to our terms of service and privacy policy</p>
          </div>
        </label>
        {errors.terms ? <div className="text-sm text-red-600 mt-3 flex items-center gap-1">
          <span>⚠</span> {errors.terms}
        </div> : null}
      </div>
    </div>
  )
}

function Confirmation() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="animate-bounce text-6xl mb-6">🚀</div>
      <div className="text-2xl font-bold text-gray-900 mb-2">Creating Your Bounty</div>
      <div className="text-gray-600">Please wait while we set up your bounty...</div>
      <div className="mt-6 w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
    </div>
  )
}

function Result({ payload, onView, onCreateAnother }) {
  return (
    <div className="max-w-4xl">
      <div className="text-center mb-8">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Bounty Created Successfully!</h2>
        <p className="text-gray-600">Your bounty has been created and is ready to go live</p>
      </div>
      
      <div className="bg-gray-900 rounded-2xl p-6 overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-100">Bounty Payload</h3>
          <button 
            onClick={() => navigator.clipboard.writeText(JSON.stringify(payload, null, 2))}
            className="px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition-colors duration-200 text-sm"
          >
            Copy JSON
          </button>
        </div>
        <pre className="text-sm text-gray-100 overflow-auto">
          {JSON.stringify(payload, null, 2)}
        </pre>
      </div>
      
      <div className="mt-8 flex justify-center gap-4">
        <button onClick={() => onView(payload)} className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-200 font-medium">
          View Bounty
        </button>
        <button onClick={onCreateAnother} className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:border-gray-400 transition-colors duration-200 font-medium">
          Create Another
        </button>
      </div>
    </div>
  )
}

export default function Wizard() {
  const { isStepValid, submitBounty, resetData } = useBounty()
  const [step, setStep] = useState(0)
  const [view, setView] = useState('form')
  const [result, setResult] = useState(null)

  const maxAllowed = useMemo(() => {
    let m = 0
    for (let i = 0; i < steps.length; i++) {
      if (isStepValid(i)) m = i
      else break
    }
    return m
  }, [isStepValid])

  function next() {
    if (isStepValid(step)) {
      if (step < steps.length - 1) setStep(step + 1)
    }
  }

  function prev() {
    if (step > 0) setStep(step - 1)
  }

  async function submit() {
    if (!isStepValid(2)) return
    setView('confirm')
    const payload = await submitBounty()
    setResult(payload)
    setView('result')
    console.log('Bounty Payload:', payload)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="flex">
        <Sidebar 
          current={view === 'form' ? step : -1} 
          onNavigate={(i) => setStep(i)} 
          maxAllowed={maxAllowed} 
        />
        
        <div className="flex-1 p-8">
          {view === 'form' ? (
            <>
              <div className="max-w-4xl mx-auto">
                {step === 0 && <StepBasics />}
                {step === 1 && <StepRewards />}
                {step === 2 && <StepBacker />}
                
                <div className="mt-12 flex justify-between items-center pt-6 border-t border-gray-200">
                  <button
                    onClick={prev}
                    className={`px-8 py-3 rounded-xl border-2 font-medium transition-all duration-200 flex items-center gap-2 ${
                      step === 0 
                        ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                        : 'border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-white hover:shadow-md'
                    }`}
                    disabled={step === 0}
                  >
                    ← Back
                  </button>
                  
                  {step < 2 ? (
                    <button
                      onClick={next}
                      className={`px-8 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                        isStepValid(step) 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 hover:shadow-lg transform hover:scale-105' 
                          : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      }`}
                      disabled={!isStepValid(step)}
                    >
                      Continue →
                    </button>
                  ) : (
                    <button
                      onClick={submit}
                      className={`px-8 py-3 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 ${
                        isStepValid(2) 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 hover:shadow-lg transform hover:scale-105' 
                          : 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      }`}
                      disabled={!isStepValid(2)}
                    >
                      🚀 Create Bounty
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : null}
          
          {view === 'confirm' && <Confirmation />}
          {view === 'result' && (
            <Result
              payload={result}
              onView={(payload) => {
                const win = window.open('', '_blank')
                if (win) {
                  win.document.write('<title>Bounty</title><pre style="white-space:pre-wrap;line-height:1.4;font-family:monospace;background:#0b1020;color:#e6e8ef;padding:16px;border-radius:12px;">' + JSON.stringify(payload, null, 2) + '</pre>')
                  win.document.close()
                }
              }}
              onCreateAnother={() => {
                resetData()
                setStep(0)
                setView('form')
                setResult(null)
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}