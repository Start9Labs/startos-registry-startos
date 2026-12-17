import { configYaml } from '../fileModels/config.yaml'
import { activeRegistries, registriesJson } from '../fileModels/registries.json'
import { sdk } from '../sdk'
import { registryHostId, registryInterfaceId } from '../utils'

export const seedRegistries = sdk.setupOnInit(async (effects) => {
  await registriesJson.merge(effects, {})
})

export const setHostnames = sdk.setupOnInit(async (effects) => {
  const registries = (await activeRegistries().const(effects)) ?? []
  for (const registry of registries) {
    const hostnames = await sdk.host
      .getOwn(effects, registryHostId(registry.id), (host) => {
        const iface =
          host?.bindings[registry.port]?.interfaces[
            registryInterfaceId(registry.id)
          ]
        if (!iface) return []
        const { nonLocal, bridge } = iface.addressInfo
        const names = [...nonLocal.hostnames, ...bridge.hostnames].map(
          ({ hostname }) => hostname,
        )
        return [...new Set(names)].sort()
      })
      .const()
    await configYaml(registry).merge(effects, {
      'registry-hostname': hostnames,
    })
  }
})
