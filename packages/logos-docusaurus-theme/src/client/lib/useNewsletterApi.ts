import { BusinessUnitType } from '@logos-theme/types/theme.types'
import { useState } from 'react'
import { parseNewsletterSubscribeResponse } from './newsletter.utils'

export const useNewsletterApi = () => {
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState({
    error: false,
    message: '',
  })

  const subscribe = async (
    buType: BusinessUnitType,
    email: string,
    newsletterId: string,
  ) => {
    setBusy(true)

    try {
      const res = await fetch(
        `https://admin-acid.logos.co/api/admin/newsletters/subscribe`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email,
            type: 'logos',
            newsletter: newsletterId,
          }),
        },
      )
      const result = await parseNewsletterSubscribeResponse(res)

      setRes(
        result.ok
          ? {
              error: false,
              message: result.message ?? 'Thank you for subscribing!',
            }
          : {
              error: true,
              message: result.message ?? 'Something went wrong!',
            },
      )
    } catch (e) {
      setRes({
        error: true,
        message: 'Something went wrong!',
      })
    }
    setBusy(false)
  }

  return {
    busy,
    error: res.error,
    message: res.message,
    subscribe,
  }
}
