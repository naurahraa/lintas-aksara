declare module '#auth-utils' {
  interface User {
    // "staff" sees and edits everything. "guest" is the public demo of the staff page.
    role: 'staff' | 'guest'
  }

  interface SecureSessionData {
    // Registrations sent from this browser, so a guest can find their own.
    codes?: string[]
    // The latest test result for each language, saved with a registration.
    placements?: Record<string, string>
  }
}

export {}
