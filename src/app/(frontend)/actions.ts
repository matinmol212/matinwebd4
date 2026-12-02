'use server'

export type InquiryState = {
  status: 'idle' | 'success' | 'error'
  message: string
  whatsappUrl?: string
}

const projectTypes = new Set([
  'New website',
  'Website redesign',
  'E-commerce website',
  'Landing page',
  'UI/UX design',
  'Other enquiry',
])

const getField = (formData: FormData, name: string, maxLength: number) => {
  const value = formData.get(name)
  return typeof value === 'string' && value.length <= maxLength ? value : null
}

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
      })[character] ?? character,
  )

const sendInquiryEmail = async ({
  email,
  html,
  name,
  text,
}: {
  email: string
  html: string
  name: string
  text: string
}) => {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL

  if (!apiKey || !from) {
    throw new Error('Email delivery is not configured')
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: ['info@matinwebd.com'],
      reply_to: email,
      subject: `Website project inquiry from ${name}`,
      text,
      html,
    }),
  })

  if (!response.ok) {
    throw new Error(`Email provider rejected the request with status ${response.status}`)
  }
}

export async function submitProjectInquiry(
  _previousState: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const website = getField(formData, 'website', 200)
  if (website) {
    return {
      status: 'success',
      message: 'Thank you. Your project enquiry has been received.',
    }
  }

  const name = getField(formData, 'name', 120)
  const email = getField(formData, 'email', 254)
  const phone = getField(formData, 'phone', 40)
  const budget = getField(formData, 'budget', 80)
  const project = getField(formData, 'project', 80)
  const message = getField(formData, 'message', 5000)

  if (
    !name?.trim() ||
    !email?.trim() ||
    !phone?.trim() ||
    !budget?.trim() ||
    !project ||
    !projectTypes.has(project) ||
    !message?.trim()
  ) {
    return {
      status: 'error',
      message: 'Please complete every required field and try again.',
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(email.trim())) {
    return {
      status: 'error',
      message: 'Please enter a valid email address.',
    }
  }

  const plainText = [
    'New website project inquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone}`,
    `Your Budget: ${budget}`,
    `Project type: ${project}`,
    '',
    'Project details:',
    message,
  ].join('\n')

  try {
    await sendInquiryEmail({
      email: email.trim(),
      name: name.trim(),
      text: plainText,
      html: `
        <h2>New website project inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Your Budget:</strong> ${escapeHtml(budget)}</p>
        <p><strong>Project type:</strong> ${escapeHtml(project)}</p>
        <p><strong>Project details:</strong></p>
        <p>${escapeHtml(message).replaceAll('\n', '<br />')}</p>
      `,
    })

    const whatsappMessage = [
      'Hello MatinWebD, I submitted a website project inquiry.',
      '',
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Budget: ${budget}`,
      `Project: ${project}`,
      `Details: ${message}`,
    ].join('\n')

    return {
      status: 'success',
      message: 'Thank you. Your project enquiry has been sent.',
      whatsappUrl: `https://api.whatsapp.com/send?phone=917387004329&text=${encodeURIComponent(whatsappMessage)}`,
    }
  } catch {
    return {
      status: 'error',
      message: 'We could not send your enquiry right now. Please try again or contact us directly.',
    }
  }
}
