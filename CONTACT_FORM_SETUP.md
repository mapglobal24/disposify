# Contact Form Setup Guide

## Overview
The contact form is now fully functional and will send emails to your Gmail account when users submit the form.

## Features
- ✅ Form validation
- ✅ Email notifications to your Gmail
- ✅ Auto-reply confirmation emails to customers
- ✅ Loading states and error handling
- ✅ Professional email templates
- ✅ IP address tracking for security

## Setup Instructions

### 1. Gmail Configuration

#### Enable 2-Step Verification
1. Go to your Google Account settings: https://myaccount.google.com/
2. Navigate to Security
3. Enable 2-Step Verification if not already enabled

#### Generate App Password
1. Go to Security > App passwords
2. Select "Mail" as the app
3. Generate a new app password
4. Copy the generated password (16 characters)

### 2. Environment Variables

Create a `.env.local` file in your project root with the following content:

```env
GMAIL_USER=your-actual-gmail@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

**Important:** Replace the placeholder values with your actual Gmail credentials.

### 3. Testing the Form

1. Start your development server: `npm run dev`
2. Navigate to `/contact`
3. Fill out the form and submit
4. Check your Gmail for the notification email
5. The customer should also receive a confirmation email

## Email Templates

### Notification Email (to you)
- Professional HTML template with all form details
- Includes customer contact information
- Shows submission timestamp and IP address
- Reply-to is set to customer's email

### Confirmation Email (to customer)
- Thank you message with your business details
- Includes their submitted message
- Provides alternative contact methods
- Professional branding

## Security Features

- Form validation on both client and server side
- IP address tracking for spam prevention
- Rate limiting (can be added if needed)
- Secure email transmission via Gmail SMTP

## Troubleshooting

### Common Issues

1. **"Failed to send message" error**
   - Check your Gmail credentials in `.env.local`
   - Ensure 2-Step Verification is enabled
   - Verify the app password is correct

2. **Emails not received**
   - Check spam/junk folder
   - Verify Gmail settings allow less secure apps (if using older method)
   - Check server logs for errors

3. **Form not submitting**
   - Check browser console for JavaScript errors
   - Verify API endpoint is accessible at `/api/contact`
   - Check network tab for failed requests

### Debug Mode

To enable debug logging, add this to your `.env.local`:

```env
DEBUG_EMAILS=true
```

## Customization

### Email Templates
Edit the email templates in `src/pages/api/contact.ts`:
- `htmlContent` - Notification email template
- `customerHtmlContent` - Confirmation email template

### Form Fields
Add or modify form fields in `src/pages/contact.tsx`:
- Update the `formData` state
- Add new input fields
- Update validation logic

### Styling
The form uses Tailwind CSS classes and can be customized in the contact page component.

## Production Deployment

When deploying to production:

1. Set environment variables in your hosting platform
2. Ensure your domain is properly configured
3. Test the form thoroughly in production environment
4. Consider adding rate limiting for spam prevention
5. Monitor email delivery rates

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review server logs for error messages
3. Test with a simple email first
4. Verify Gmail settings and app passwords
