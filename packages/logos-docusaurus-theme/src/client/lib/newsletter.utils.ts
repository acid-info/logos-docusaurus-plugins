export type NewsletterSubscribeResult = {
  ok: boolean
  message?: string
}

export const parseNewsletterSubscribeResponse = async (
  res: Response,
): Promise<NewsletterSubscribeResult> => {
  let data: any = null
  try {
    data = await res.json()
  } catch (e) {
    data = null
  }

  const message =
    typeof data?.message === 'string' && data.message.trim().length
      ? data.message
      : undefined

  return {
    ok: res.ok && data?.success !== false,
    message,
  }
}
