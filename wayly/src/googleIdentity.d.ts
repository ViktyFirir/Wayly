/** Только те части Google Identity Services, которые использует сайт */

export interface GoogleCredentialResponse {
  credential: string
}

export interface GoogleButtonOptions {
  theme: 'outline' | 'filled_black'
  size: 'large'
  text: 'signin_with' | 'signup_with'
  width: number
  locale: string
}

export interface GoogleIdentity {
  accounts: {
    id: {
      initialize: (config: {
        client_id: string
        callback: (response: GoogleCredentialResponse) => void
      }) => void
      renderButton: (parent: HTMLElement, options: GoogleButtonOptions) => void
    }
  }
}

declare global {
  interface Window {
    google?: GoogleIdentity
  }
}