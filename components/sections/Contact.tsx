'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, AlertCircle } from 'lucide-react'

const SERVICES = [
  'Desarrollo de software a medida',
  'Arquitectura de software y sistemas',
  'Infraestructura cloud & DevOps',
  'Solución integral (Dev + Cloud + Arquitectura)',
  'Modernización y migración cloud',
  'Auditoría técnica y optimización',
]

const COUNTRIES = [
  'Colombia', 'México', 'Argentina', 'Chile', 'Perú', 'Ecuador',
  'Venezuela', 'España', 'Estados Unidos', 'Otro',
]

type FormState = {
  full_name: string
  email: string
  company: string
  phone: string
  country: string
  services: string[]
  message: string
}

const empty: FormState = {
  full_name: '', email: '', company: '', phone: '',
  country: '', services: [], message: '',
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(empty)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})

  const set = (k: keyof FormState, v: string) => {
    setForm(f => ({ ...f, [k]: v }))
    setErrors(e => ({ ...e, [k]: '' }))
  }

  const toggleService = (s: string) => {
    setForm(f => ({
      ...f,
      services: f.services.includes(s)
        ? f.services.filter(x => x !== s)
        : [...f.services, s],
    }))
    setErrors(e => ({ ...e, services: '' }))
  }

  const validate = () => {
    const e: typeof errors = {}
    if (!form.full_name.trim()) e.full_name = 'Requerido'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Email corporativo inválido'
    if (!form.company.trim()) e.company = 'Requerido'
    if (!form.services.length) e.services = 'Selecciona al menos una capacidad de interés'
    if (form.message.trim().length < 20) e.message = 'Cuéntanos un poco más sobre tu proyecto (mín. 20 caracteres)'
    return e
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <section id="contacto" className="py-28" style={{ background: 'var(--cr-gray)' }}>
        <div className="max-w-xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-6 bg-white p-10 rounded-2xl shadow-xl border border-slate-100"
          >
            <CheckCircle size={60} style={{ color: 'var(--cr-cta)' }} />
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 32, color: 'var(--cr-dark)' }}>
              ¡Solicitud recibida!
            </h2>
            <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.6 }}>
              Uno de nuestros arquitectos o ingenieros senior revisará tu proyecto y te contactará en menos de 24 horas hábiles.
            </p>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="contacto" aria-label="Contacto Estratégico" className="py-28" style={{ background: 'var(--cr-gray)' }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-16 items-start">

          {/* Left: copy */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider block mb-3" style={{ color: 'var(--cr-accent)' }}>
              Iniciemos tu Proyecto
            </span>
            <h2 className="mb-5" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 'clamp(30px, 3.5vw, 42px)', color: 'var(--cr-dark)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Hablemos de ingeniería, arquitectura y escala
            </h2>
            <p className="mb-10 text-slate-600 text-base" style={{ lineHeight: 1.7 }}>
              Cuéntanos qué reto quieres resolver. Evaluamos la viabilidad técnica, definimos la arquitectura y te proponemos una solución a medida con todo integrado. Sin intermediarios comerciales.
            </p>

            <div className="flex flex-col gap-6">
              {[
                { title: 'Trato directo con ingenieros senior', desc: 'Hablas con los mismos profesionales que diseñarán y construirán la solución.' },
                { title: 'Diagnóstico técnico sin compromiso', desc: '30 minutos para analizar la arquitectura, el alcance y los objetivos de negocio.' },
                { title: 'Propuesta técnica en 48 horas', desc: 'Blueprint de arquitectura, cronograma de sprints y presupuesto transparente.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3.5 items-start">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: 'var(--cr-cta)' }} />
                  <div>
                    <p className="font-bold text-sm text-[var(--cr-dark)]">{item.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.form
            onSubmit={submit}
            noValidate
            className="lg:col-span-3 rounded-2xl p-8 sm:p-10 flex flex-col gap-5 bg-white shadow-xl"
            style={{ border: '1px solid rgba(0,29,74,0.06)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Row 1 */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nombre completo *" error={errors.full_name}>
                <input
                  type="text" value={form.full_name} onChange={e => set('full_name', e.target.value)}
                  placeholder="Carlos Mendoza"
                  className={inputCls(!!errors.full_name)}
                />
              </Field>
              <Field label="Email corporativo *" error={errors.email}>
                <input
                  type="email" value={form.email} onChange={e => set('email', e.target.value)}
                  placeholder="carlos@tuempresa.com"
                  className={inputCls(!!errors.email)}
                />
              </Field>
            </div>

            {/* Row 2 */}
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Empresa u organización *" error={errors.company}>
                <input
                  type="text" value={form.company} onChange={e => set('company', e.target.value)}
                  placeholder="Fintech Global S.A.S."
                  className={inputCls(!!errors.company)}
                />
              </Field>
              <Field label="Teléfono / WhatsApp">
                <input
                  type="tel" value={form.phone} onChange={e => set('phone', e.target.value)}
                  placeholder="+57 300 000 0000"
                  className={inputCls(false)}
                />
              </Field>
            </div>

            {/* Country */}
            <Field label="País">
              <select value={form.country} onChange={e => set('country', e.target.value)} className={inputCls(false)}>
                <option value="">Selecciona tu país</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>

            {/* Services */}
            <Field label="Capacidades de tu interés *" error={errors.services} grouped>
              <div className="flex flex-wrap gap-2 pt-1.5">
                {SERVICES.map(s => {
                  const isSelected = form.services.includes(s)
                  return (
                    <button
                      key={s} type="button" onClick={() => toggleService(s)}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer"
                      style={isSelected
                        ? { background: 'var(--cr-cta)', color: '#001d4a', border: '1px solid var(--cr-cta)', boxShadow: '0 2px 8px rgba(236,164,0,0.3)' }
                        : { background: 'transparent', color: '#475569', border: '1px solid #cbd5e1' }
                      }
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
            </Field>

            {/* Message */}
            <Field label="Cuéntanos sobre tu proyecto o reto técnico *" error={errors.message}>
              <textarea
                rows={4} value={form.message} onChange={e => set('message', e.target.value)}
                placeholder="Describe el sistema que deseas construir o escalar, volumen de usuarios esperado, retos de infraestructura o estado actual..."
                className={inputCls(!!errors.message)}
                style={{ resize: 'vertical' }}
              />
            </Field>

            {status === 'error' && (
              <div className="flex items-center gap-2 text-sm text-red-500 bg-red-50 p-3 rounded-lg border border-red-200">
                <AlertCircle size={16} /> Hubo un error al enviar el formulario. Por favor contáctanos directamente a contacto@creality.co
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-shimmer self-start inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-sm font-bold shadow-lg transition-opacity cursor-pointer mt-2"
              style={{ background: 'var(--grad-cta)', color: '#001d4a', opacity: status === 'loading' ? 0.7 : 1 }}
            >
              {status === 'loading' ? 'Enviando solicitud…' : <>Agendar llamada de diagnóstico <ArrowRight size={15} /></>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

const inputCls = (hasError: boolean) =>
  `w-full px-4 py-2.5 rounded-lg text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ECA400]/80 ${hasError ? 'border-red-400 bg-red-50/20' : 'border-slate-200 focus-visible:border-[#ECA400]'}`

function fieldId(label: string) {
  return `field-${label.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}`
}

function Field({ label, error, children, grouped }: { label: string; error?: string; children: React.ReactNode; grouped?: boolean }) {
  const id = fieldId(label)
  const errorId = error ? `${id}-error` : undefined

  if (grouped) {
    return (
      <div className="flex flex-col gap-1.5">
        <span id={id} className="text-xs font-semibold" style={{ color: 'var(--cr-muted)' }}>{label}</span>
        <div role="group" aria-labelledby={id} {...(errorId ? { 'aria-describedby': errorId } : {})}>
          {children}
        </div>
        {error && <p id={errorId} role="alert" className="text-xs text-red-500 font-medium">{error}</p>}
      </div>
    )
  }

  const child = React.isValidElement(children)
    ? React.cloneElement(children as React.ReactElement<React.HTMLAttributes<HTMLElement>>, {
        id,
        ...(errorId ? { 'aria-describedby': errorId, 'aria-invalid': true as unknown as boolean } : {}),
      })
    : children

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-xs font-semibold" style={{ color: 'var(--cr-muted)' }}>{label}</label>
      <div className="[&_input]:bg-slate-50 [&_input]:text-slate-800 [&_input]:border [&_input]:border-slate-200 [&_select]:bg-slate-50 [&_select]:text-slate-800 [&_select]:border [&_select]:border-slate-200 [&_select]:appearance-none [&_textarea]:bg-slate-50 [&_textarea]:text-slate-800 [&_textarea]:border [&_textarea]:border-slate-200">
        {child}
      </div>
      {error && <p id={errorId} role="alert" className="text-xs text-red-500 font-medium">{error}</p>}
    </div>
  )
}
