import RoleJSONEncoder from '../coder/RoleJSONEncoder'
import RoleRuleJSONEncoder from '../coder/RoleRuleJSONEncoder'

export default async function createRoleWithRules({
  rolesApi,
  rulesApi,
  values,
  rules = [],
  canCreateRules = false,
}) {
  const role = RoleJSONEncoder.default(values)

  const selected = rules.map((rule) => ({
    featureId: rule.featureId,
    request: RoleRuleJSONEncoder.default({
      featureName: rule.featureName,
      roleName: role.name,
      level: rule.level,
      priority: 0,
    }),
  }))

  if (
    selected.some(
      (item) => !Number.isSafeInteger(item.featureId) || item.featureId <= 0,
    )
  ) {
    throw new Error('Некорректный идентификатор действия')
  }

  if (
    new Set(selected.map((item) => item.featureId)).size !== selected.length
  ) {
    throw new Error('Действие выбрано несколько раз')
  }

  if (selected.length && !canCreateRules) {
    throw Object.assign(new Error(), { code: 1410 })
  }

  if (selected.length) {
    const existing = await rolesApi.findAll({ search: role.name })

    if (existing.some((item) => item.name === role.name)) {
      throw Object.assign(new Error(), {
        code: 'ROLE_NAME_AMBIGUOUS',
      })
    }
  }

  let roleId

  try {
    const response = await rolesApi.create(role)
    roleId = response.insertId

    if (!Number.isSafeInteger(roleId) || roleId <= 0) {
      throw new Error('Сервер не вернул ID роли')
    }
  } catch (error) {
    if (
      Number.isInteger(error.code) &&
      error.code >= 1400 &&
      error.code <= 1499
    ) {
      throw error
    }

    throw Object.assign(new Error(), {
      code: 'ROLE_CREATE_UNCONFIRMED',
      cause: error,
    })
  }

  if (!selected.length) {
    return {
      roleId,
      total: 0,
      confirmed: 0,
      complete: true,
    }
  }

  let rulesError = null

  try {
    const catalog = await rolesApi.findAll({ search: role.name })
    const matches = catalog.filter((item) => item.name === role.name)

    if (matches.length !== 1 || matches[0].id !== roleId) {
      throw Object.assign(new Error(), {
        code: 'ROLE_NAME_AMBIGUOUS',
      })
    }

    for (const item of selected) {
      await rulesApi.create(item.request)
    }
  } catch (error) {
    rulesError = error
  }

  try {
    const actual = await rulesApi.findAll({ roleId })

    if (actual.some((rule) => rule.role !== roleId)) {
      throw new Error('Сервер вернул правила другой роли')
    }

    const confirmed = selected.filter((item) =>
      actual.some(
        (rule) =>
          rule.feature === item.featureId &&
          rule.level === item.request.level &&
          rule.priority === item.request.priority,
      ),
    ).length

    return {
      roleId,
      total: selected.length,
      confirmed,
      complete: confirmed === selected.length,
      error: rulesError,
    }
  } catch (error) {
    return {
      roleId,
      total: selected.length,
      confirmed: null,
      complete: false,
      error: rulesError || error,
    }
  }
}
