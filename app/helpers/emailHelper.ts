export function buildEmailPayload(to: string, subject: string, body: string): Readonly<{
  to: string;
  subject: string;
  body: string;
}> {
  return {
    to,
    subject,
    body,
  } as const;
}

