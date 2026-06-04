'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { CheckCircle, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email'),
  address: z.string().min(5, 'Please enter your service address'),
  serviceType: z.string().min(1, 'Please select a service type'),
  urgency: z.string().optional(),
  message: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const serviceTypes = ['AC Repair', 'Heating Repair', 'HVAC Installation', 'Air Duct Cleaning', 'Maintenance Plan', 'Emergency Service', 'Free Estimate', 'Other']
const urgencies = ['Emergency — Need help ASAP', 'Urgent — Within 24 hours', 'Soon — Within a week', 'Planning ahead — Flexible timing']

export function ServiceForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>()

  const onSubmit = async (data: FormValues) => {
    if (!schema.safeParse(data).success) return
    setStatus('loading')
    try {
      const res = await fetch('/api/service-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error()
      setStatus('success')
      reset()
    } catch {
      setStatus('error')
    }
  }

  const field = (err: boolean) => cn(
    'w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 outline-none transition-colors',
    err ? 'border-rose-400 dark:border-rose-600' : 'border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400'
  )

  if (status === 'success') {
    return (
      <div className="py-14 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Request Received!</h3>
        <p className="text-slate-500 dark:text-slate-400 mb-1">We&apos;ll call you within <strong>30 minutes</strong> during business hours.</p>
        <p className="text-slate-400 text-sm mb-6">For emergencies, call <a href="tel:+17035550142" className="text-blue-600 dark:text-blue-400 font-semibold">(703) 555-0142</a> directly.</p>
        <button onClick={() => setStatus('idle')} className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">Submit another request</button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Full Name *</label>
          <input {...register('name')} placeholder="John Smith" className={field(!!errors.name)} />
          {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Phone *</label>
          <input {...register('phone')} type="tel" placeholder="(703) 555-0000" className={field(!!errors.phone)} />
          {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Email *</label>
        <input {...register('email')} type="email" placeholder="john@email.com" className={field(!!errors.email)} />
        {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Service Address *</label>
        <input {...register('address')} placeholder="123 Main St, Arlington, VA 22201" className={field(!!errors.address)} />
        {errors.address && <p className="mt-1 text-xs text-rose-500">{errors.address.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Service Needed *</label>
          <select {...register('serviceType')} className={cn(field(!!errors.serviceType), 'cursor-pointer')}>
            <option value="">Select service…</option>
            {serviceTypes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.serviceType && <p className="mt-1 text-xs text-rose-500">{errors.serviceType.message}</p>}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Urgency</label>
          <select {...register('urgency')} className={cn(field(false), 'cursor-pointer')}>
            <option value="">Select urgency…</option>
            {urgencies.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wide mb-1.5">Describe the Problem</label>
        <textarea {...register('message')} rows={4} placeholder="E.g. AC stopped blowing cold air, making a loud noise when it starts up…" className={cn(field(false), 'resize-none')} />
      </div>

      {status === 'error' && (
        <p className="text-sm text-rose-500 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 rounded-xl px-4 py-3">
          Something went wrong. Please call us directly at (703) 555-0142.
        </p>
      )}

      <button type="submit" disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors disabled:opacity-60 shadow-lg shadow-blue-700/20">
        {status === 'loading' ? 'Submitting…' : <><Send className="w-4 h-4" /> Request Service</>}
      </button>
      <p className="text-xs text-center text-slate-400">We&apos;ll call you within 30 minutes during business hours. For emergencies, call directly.</p>
    </form>
  )
}
