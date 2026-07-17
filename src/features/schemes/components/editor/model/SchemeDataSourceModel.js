import SchemaProxy from 'Core/scheme-proxy/SchemaProxy.js'
import SchemaProxyIncomingItem from 'Core/scheme-proxy/SchemaProxyIncomingItem.js'
import SchemaProxyOutgoingItem from 'Core/scheme-proxy/SchemaProxyOutgoingItem.js'

function parseProxy(value) {
  if (value && typeof value === 'object') {
    return value
  }

  try {
    return JSON.parse(value || '{}')
  } catch {
    return {}
  }
}

function hasParameterId(value) {
  return value !== null && value !== undefined && value !== ''
}

export default class SchemeDataSourceModel {
  constructor({ node, proxy }) {
    this.node = node
    this.proxy = parseProxy(proxy)
  }

  getFormData() {
    if (!this.node) {
      return {
        incoming: [],
        outgoing: [],
      }
    }

    const currentNodeProxy = new SchemaProxy(this.proxy).get(this.node.name)

    const incoming = Object.keys(this.node.exports || {}).map((key) => {
      const saved = currentNodeProxy?.incoming?.find(
        (item) => item.parameter === key,
      )

      return {
        node: this.node.name,
        parameter: key,
        type: this.node.exports[key].type,
        parameterId: saved?.parameterId ?? null,
      }
    })

    const outgoing = Object.keys(this.node.invocations || {}).map((key) => {
      const invocation = this.node.invocations[key]
      const saved = currentNodeProxy?.outgoing?.find(
        (item) => item.type === invocation.type,
      )

      return {
        node: this.node.name,
        type: invocation.type,
        parameterId: saved?.parameterId ?? null,
        value: saved?.value ?? null,
      }
    })

    return {
      incoming,
      outgoing,
    }
  }

  createProxy(data) {
    const nextProxy = new SchemaProxy(this.proxy)
    const selectedNodeProxy = new SchemaProxy()

    const incoming = Array.isArray(data?.incoming) ? data.incoming : []
    const outgoing = Array.isArray(data?.outgoing) ? data.outgoing : []

    incoming.forEach((item) => {
      if (hasParameterId(item.parameterId)) {
        selectedNodeProxy
          .getOrCreate(item.node)
          .push(new SchemaProxyIncomingItem(item))
      }
    })

    outgoing.forEach((item) => {
      if (hasParameterId(item.parameterId)) {
        selectedNodeProxy
          .getOrCreate(item.node)
          .push(new SchemaProxyOutgoingItem(item))
      }
    })

    if (this.node && selectedNodeProxy.isEmpty) {
      nextProxy.delete(this.node.name)
    } else {
      nextProxy.assign(selectedNodeProxy)
    }

    return nextProxy.data
  }
}
