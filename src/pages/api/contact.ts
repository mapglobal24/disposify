import type { NextApiRequest, NextApiResponse } from 'next'
import nodemailer from 'nodemailer'

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  company?: string
  subject: string
  message: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const { firstName, lastName, email, phone, company, subject, message }: ContactFormData = req.body

    // Validate required fields
    if (!firstName || !lastName || !email || !subject || !message) {
      return res.status(400).json({ message: 'Missing required fields' })
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER, // Your Gmail address
        pass: process.env.GMAIL_APP_PASSWORD // Gmail App Password
      }
    })

    // Email content
    const subjectText = getSubjectText(subject)
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #87BD41; border-bottom: 2px solid #87BD41; padding-bottom: 10px;">
          New Contact Form Submission - Disposify
        </h2>
        
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #333; margin-top: 0;">Contact Information</h3>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
          ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
          <p><strong>Subject:</strong> ${subjectText}</p>
        </div>
        
        <div style="background-color: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h3 style="color: #333; margin-top: 0;">Message</h3>
          <p style="line-height: 1.6; color: #555;">${message.replace(/\n/g, '<br>')}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #e8f5e8; border-radius: 8px;">
          <p style="margin: 0; color: #2d5a2d; font-size: 14px;">
            <strong>Submission Details:</strong><br>
            Date: ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}<br>
            IP Address: ${req.headers['x-forwarded-for'] || req.socket.remoteAddress}
          </p>
        </div>
      </div>
    `

    const textContent = `
New Contact Form Submission - Disposify

Contact Information:
Name: ${firstName} ${lastName}
Email: ${email}
${phone ? `Phone: ${phone}` : ''}
${company ? `Company: ${company}` : ''}
Subject: ${subjectText}

Message:
${message}

Submission Details:
Date: ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}
IP Address: ${req.headers['x-forwarded-for'] || req.socket.remoteAddress}
    `

    // Send email
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER, // Send to your Gmail
      replyTo: email, // Set reply-to as the customer's email
      subject: `New Contact Form: ${subjectText} - ${firstName} ${lastName}`,
      text: textContent,
      html: htmlContent
    })

    // Send confirmation email to customer
    const customerHtmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #87BD41; border-bottom: 2px solid #87BD41; padding-bottom: 10px;">
          Thank You for Contacting Disposify
        </h2>
        
        <p>Dear ${firstName} ${lastName},</p>
        
        <p>Thank you for reaching out to us! We have received your message and will get back to you within 24 hours.</p>
        
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #333; margin-top: 0;">Your Message Details</h3>
          <p><strong>Subject:</strong> ${subjectText}</p>
          <p><strong>Message:</strong></p>
          <p style="line-height: 1.6; color: #555;">${message.replace(/\n/g, '<br>')}</p>
        </div>
        
        <p>In the meantime, you can:</p>
        <ul>
          <li>Call us directly at <a href="tel:+447801285053" style="color: #87BD41;">+44 7801285053</a></li>
          <li>Explore our product range on our website</li>
          <li>Check our business hours: Monday-Friday 9:00 AM - 6:00 PM GMT</li>
        </ul>
        
        <p>Best regards,<br>
        The Disposify Team</p>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #e8f5e8; border-radius: 8px;">
          <p style="margin: 0; color: #2d5a2d; font-size: 12px;">
            This is an automated confirmation email. Please do not reply to this message.
          </p>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: email,
      subject: 'Thank you for contacting Disposify - We\'ll get back to you soon!',
      html: customerHtmlContent
    })

    res.status(200).json({ message: 'Message sent successfully' })
  } catch (error) {
    console.error('Contact form error:', error)
    res.status(500).json({ message: 'Failed to send message. Please try again.' })
  }
}

function getSubjectText(subject: string): string {
  const subjectMap: { [key: string]: string } = {
    'quote': 'Request a Quote',
    'product-info': 'Product Information',
    'custom-packaging': 'Custom Packaging',
    'bulk-order': 'Bulk Order Inquiry',
    'support': 'Technical Support',
    'other': 'Other Inquiry'
  }
  return subjectMap[subject] || subject
}
