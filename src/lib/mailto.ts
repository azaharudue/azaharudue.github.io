export function buildMailto(
  email: string,
  name: string,
  from: string,
  message: string,
  subjectPrefix = 'Portfolio enquiry from',
): string {
  const subject = `${subjectPrefix} ${name}`
  const body = `${message}\n\n— ${name}\n${from}`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
