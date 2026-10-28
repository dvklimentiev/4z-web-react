export default async function changeRoleRule({
  rulesApi,
  roleId,
  rule,
  mode,
  values,
  signal,
}) {
  if (rule.role !== roleId || !['edit', 'remove'].includes(mode)) {
    throw new Error('Некорректная операция над правилом роли')
  }

  signal?.throwIfAborted()

  const before = await rulesApi.findAll({ roleId }, { signal })

  signal?.throwIfAborted()

  if (before.some((item) => item.role !== roleId)) {
    throw new Error('Сервер вернул правила другой роли')
  }

  const current = before.find((item) => item.id === rule.id)

  if (!current) {
    return {
      rules: before,
      confirmed: mode === 'remove',
      conflict: mode === 'edit',
    }
  }

  if (
    current.role !== roleId ||
    current.feature !== rule.feature ||
    current.featureGroup !== rule.featureGroup ||
    current.unit !== rule.unit ||
    current.level !== rule.level ||
    current.priority !== rule.priority
  ) {
    return { rules: before, confirmed: false, conflict: true }
  }

  let requestError = null

  try {
    if (mode === 'edit') {
      await rulesApi.update({ ...values, id: rule.id })
    } else {
      await rulesApi.remove(rule.id)
    }
  } catch (error) {
    requestError = error
  }

  let rules

  try {
    rules = await rulesApi.findAll({ roleId }, { signal })
  } catch (cause) {
    throw Object.assign(
      new Error('Не удалось подтвердить результат операции'),
      {
        code: 'RULE_MUTATION_UNCONFIRMED',
        cause: requestError || cause,
      },
    )
  }

  if (rules.some((item) => item.role !== roleId)) {
    throw Object.assign(new Error('Сервер вернул правила другой роли'), {
      code: 'RULE_MUTATION_UNCONFIRMED',
    })
  }

  const actual = rules.find((item) => item.id === rule.id)

  const confirmed =
    mode === 'remove'
      ? !actual
      : Boolean(
          actual &&
          actual.feature === rule.feature &&
          actual.featureGroup === rule.featureGroup &&
          actual.unit === rule.unit &&
          actual.level === values.level &&
          actual.priority === values.priority,
        )

  return {
    rules,
    confirmed,
    conflict: false,
    error: requestError,
  }
}
