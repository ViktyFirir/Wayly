import type { GoogleIdentity } from '../googleIdentity'

const SCRIPT_SRC = 'https://accounts.google.com/gsi/client'

let pending: Promise<GoogleIdentity> | null = null

export function loadGoogleScript(): Promise<GoogleIdentity> {
  if (window.google !== undefined) return Promise.resolve(window.google)

  if (pending !== null) return pending

  pending = new Promise<GoogleIdentity>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true

    script.onload = () => {
      if (window.google === undefined) {
        pending = null
        reject(new Error('Google не отдал библиотеку входа'))
        return
      }

      resolve(window.google)
    }

    script.onerror = () => {
      pending = null
      reject(new Error('Не удалось загрузить скрипт Google'))
    }

    document.head.append(script)
  })

  return pending
}