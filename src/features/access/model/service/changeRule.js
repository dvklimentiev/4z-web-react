import RuleJSONDecoder from '../coder/RuleJSONDecoder'
import RuleUpdateJSONEncoder from '../coder/RuleUpdateJSONEncoder'

const referenceFields = [
  'id',
  'feature',
  'featureGroup',
  'role',
  'user',
  'unit',
]

function sameReferences(left, right) {
  return Boolean(
    right && referenceFields.every((field) => left[field] === right[field]),
  )
}

export default async function changeRule({
  rulesApi,
  rule,
  mode,
  values,
  signal,
}) {
  if (!['edit', 'remove'].includes(mode)) {
    throw new Error('Некорректная операция над правилом')
  }

  const snapshot = RuleJSONDecoder.parse(rule)

  const request =
    mode === 'edit'
      ? RuleUpdateJSONEncoder.default({
          ...values,
          id: snapshot.id,
        })
      : null

  async function read() {
    signal?.throwIfAborted()

    try {
      const actual = await rulesApi.get(snapshot.id)

      signal?.throwIfAborted()

      if (actual.id !== snapshot.id) {
        throw new Error('Сервер вернул другое правило')
      }

      return actual
    } catch (error) {
      signal?.throwIfAborted()

      if (error.code === 1406) return null

      throw error
    }
  }

  const current = await read()

  if (!current) {
    return {
      rule: null,
      confirmed: mode === 'remove',
      conflict: mode === 'edit',
      error: null,
    }
  }

  if (
    !sameReferences(snapshot, current) ||
    current.level !== snapshot.level ||
    current.priority !== snapshot.priority
  ) {
    return {
      rule: current,
      confirmed: false,
      conflict: true,
      error: null,
    }
  }

  if (
    mode === 'edit' &&
    current.level === request.level &&
    current.priority === request.priority
  ) {
    return {
      rule: current,
      confirmed: true,
      conflict: false,
      error: null,
    }
  }

  signal?.throwIfAborted()

  let requestError = null

  try {
    if (mode === 'edit') {
      await rulesApi.update(request)
    } else {
      await rulesApi.remove(snapshot.id)
    }
  } catch (error) {
    requestError = error
  }

  signal?.throwIfAborted()

  let actual

  try {
    actual = await read()
  } catch (cause) {
    signal?.throwIfAborted()

    throw Object.assign(
      new Error('Не удалось подтвердить результат операции'),
      {
        code: 'RULE_MUTATION_UNCONFIRMED',
        cause: requestError || cause,
      },
    )
  }

  const confirmed =
    mode === 'remove'
      ? actual === null
      : Boolean(
          sameReferences(snapshot, actual) &&
          actual.level === request.level &&
          actual.priority === request.priority,
        )

  return {
    rule: actual,
    confirmed,
    conflict: false,
    error: requestError,
  }
}
