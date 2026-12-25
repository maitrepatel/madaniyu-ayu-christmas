import emailjs from '@emailjs/browser';

// EmailJS credentials from https://dashboard.emailjs.com/
export const EMAILJS_SERVICE_ID = 'service_y6cqolg';
export const EMAILJS_TEMPLATE_ID = 'template_sswvj2m';
export const EMAILJS_PUBLIC_KEY = 'MN6FmesXd4XD3z2Nd';

/**
 * Sends Madaniyu (Ayu)'s Christmas wish to your Gmail via EmailJS.
 * @param {string} wish - The wish message written by Ayu.
 */
export async function sendChristmasWish(wish) {
  const trimmedWish = typeof wish === 'string' ? wish.trim() : '';
  if (!trimmedWish) {
    throw new Error('Please write your Christmas wish first, Ayu! ❤️');
  }

  if (
    !EMAILJS_SERVICE_ID ||
    !EMAILJS_TEMPLATE_ID ||
    !EMAILJS_PUBLIC_KEY ||
    EMAILJS_SERVICE_ID === 'YOUR_EMAILJS_SERVICE_ID' ||
    EMAILJS_TEMPLATE_ID === 'YOUR_EMAILJS_TEMPLATE_ID' ||
    EMAILJS_PUBLIC_KEY === 'YOUR_EMAILJS_PUBLIC_KEY'
  ) {
    throw new Error(
      'EmailJS credentials are not configured yet in src/config/email.js.'
    );
  }

  const submissionTime = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'short',
  });

  const response = await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      wish_message: trimmedWish,
      submission_time: submissionTime,
    },
    {
      publicKey: EMAILJS_PUBLIC_KEY,
    }
  );

  if (response.status !== 200) {
    throw new Error('Unexpected response from EmailJS.');
  }

  return response;
}
