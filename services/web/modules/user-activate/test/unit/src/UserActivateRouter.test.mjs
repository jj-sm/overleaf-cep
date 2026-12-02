import { vi } from 'vitest'

const MODULE_PATH = '../../../app/src/UserActivateRouter.mjs'
const userActivateController = {
  activateAccountPage: vi.fn(),
  registerNewUser: vi.fn(),
  register: vi.fn(),
}
const authenticationController = {
  addEndpointToLoginWhitelist: vi.fn(),
}

describe('UserActivateRouter', function () {
  beforeEach(async function () {
    vi.resetModules()
    vi.doMock('../../../app/src/UserActivateController.mjs', () => ({
      default: userActivateController,
    }))
    vi.doMock(
      '../../../../../app/src/Features/Authentication/AuthenticationController.mjs',
      () => ({
        default: authenticationController,
      })
    )
  })

  it('does not shadow the admin-tools user management route', async function () {
    const UserActivateRouter = (await import(MODULE_PATH)).default
    const routes = []
    const webRouter = {
      get: (path, ...handlers) => routes.push({ method: 'get', path, handlers }),
      post: (path, ...handlers) =>
        routes.push({ method: 'post', path, handlers }),
    }

    UserActivateRouter.apply(webRouter)

    expect(routes).not.toContainEqual(
      expect.objectContaining({ method: 'get', path: '/admin/user' })
    )
    expect(routes).toContainEqual(
      expect.objectContaining({ method: 'get', path: '/admin/register' })
    )
    expect(routes).toContainEqual(
      expect.objectContaining({ method: 'post', path: '/admin/register' })
    )
  })
})
