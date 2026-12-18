export const contact = {
  email: 'tmaji435@gmail.com', // PLACEHOLDER – used for mailto: and displayed on the page
  socials: [
    { label: 'GitHub', url: 'https://github.com/example' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/example' },
  ],
  /**
   * Optional Formspree form id (the part after /f/ in your endpoint).
   * Better: set VITE_FORMSPREE_ID in a .env file. When empty, the form opens
   * the visitor's email client via mailto: instead.
   */
  formspreeId: (import.meta.env.VITE_FORMSPREE_ID as string | undefined) ?? '',
} as const
