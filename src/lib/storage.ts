import type { RsvpSubmission } from "./types"

const STORAGE_KEY = "wedding-rsvp-submissions"

export function saveRsvpSubmission(submission: RsvpSubmission): void {
  try {
    const existing = getRsvpSubmissions()
    existing.push(submission)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
  } catch {
    console.warn("Failed to save RSVP submission to localStorage")
  }
}

export function getRsvpSubmissions(): RsvpSubmission[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? (JSON.parse(data) as RsvpSubmission[]) : []
  } catch {
    return []
  }
}

export function hasExistingRsvp(email: string): boolean {
  try {
    const submissions = getRsvpSubmissions()
    return submissions.some(
      (s) => s.email.toLowerCase() === email.toLowerCase()
    )
  } catch {
    return false
  }
}
