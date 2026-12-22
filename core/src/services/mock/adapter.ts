import { AxiosError, type AxiosAdapter, type AxiosResponse } from 'axios'
import { demoUsers, orders, summary } from '@/services/mock/data'

/** Demo only: the "token" is the user's email. */
const tokenOf = (header: unknown) => String(header ?? '').replace('Bearer ', '')

/** Answers requests in the browser, so the demo runs without a backend. */
export const mockAdapter: AxiosAdapter = async (request) => {
  const reply = (status: number, data: unknown): AxiosResponse => ({
    status,
    statusText: '',
    data,
    headers: {},
    config: request,
  })
  const fail = (status: number) => {
    const message = `Mock API: ${status} for ${request.url}`
    throw new AxiosError(message, undefined, request, undefined, reply(status, null))
  }

  if (request.url === '/auth/login') {
    const { email } = JSON.parse(String(request.data)) as { email: string }
    return demoUsers.some((user) => user.email === email) ? reply(200, { token: email }) : fail(422)
  }

  const user = demoUsers.find(
    ({ email }) => email === tokenOf(request.headers.get('Authorization')),
  )
  if (!user) return fail(401)

  switch (request.url) {
    case '/auth/me':
      return reply(200, user)
    case '/account/summary':
      return reply(200, summary)
    case '/orders':
      return reply(200, orders)
    default:
      return fail(404)
  }
}
