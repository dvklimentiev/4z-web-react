import RuleJSONEncoder from '../coder/RuleJSONEncoder'

export default async function createRule({
  rulesApi,
  rolesApi,
  featuresApi,
  featureGroupsApi,
  targetType,
  subjectType,
  target,
  subject,
  level,
  priority,
  signal,
}) {
  if (
    !['feature', 'group'].includes(targetType) ||
    !['role', 'user'].includes(subjectType) ||
    !Number.isSafeInteger(target?.id) ||
    target.id <= 0 ||
    !Number.isSafeInteger(subject?.id) ||
    subject.id <= 0 ||
    typeof target.name !== 'string' ||
    !target.name.trim() ||
    (subjectType === 'role' &&
      (typeof subject.name !== 'string' || !subject.name.trim()))
  ) {
    throw Object.assign(new Error(), {
      code: 'RULE_VALUES_INVALID',
    })
  }

  const request = RuleJSONEncoder.default({
    featureName: targetType === 'feature' ? target.name : null,
    featureGroupName: targetType === 'group' ? target.name : null,
    roleName: subjectType === 'role' ? subject.name : null,
    userId: subjectType === 'user' ? subject.id : null,
    level,
    priority,
  })

  signal?.throwIfAborted()

  const api = targetType === 'feature' ? featuresApi : featureGroupsApi

  const actualTarget = await api.get(target.id)

  signal?.throwIfAborted()

  const targetName = request.featureName ?? request.featureGroupName

  if (actualTarget.id !== target.id || actualTarget.name !== targetName) {
    throw Object.assign(new Error(), {
      code: 'RULE_TARGET_CHANGED',
    })
  }

  if (subjectType === 'role') {
    const roles = await rolesApi.findAll({}, { signal })

    signal?.throwIfAborted()

    const matches = roles.filter((role) => role.name === request.roleName)

    if (
      matches.length !== 1 ||
      matches[0].id !== subject.id ||
      matches[0].unit !== subject.unit
    ) {
      throw Object.assign(new Error(), {
        code: 'RULE_ROLE_AMBIGUOUS',
      })
    }
  }

  signal?.throwIfAborted()

  let insertId

  try {
    const created = await rulesApi.create(request)
    insertId = created.insertId

    if (!Number.isSafeInteger(insertId) || insertId <= 0) {
      throw new Error('Сервер не вернул ID правила')
    }
  } catch (cause) {
    if ([1401, 1402, 1403, 1404, 1407, 1408, 1409, 1410].includes(cause.code)) {
      throw cause
    }

    throw Object.assign(new Error(), {
      code: 'RULE_CREATE_UNCONFIRMED',
      cause,
    })
  }

  signal?.throwIfAborted()

  try {
    const rule = await rulesApi.get(insertId)

    signal?.throwIfAborted()

    return {
      insertId,
      confirmed:
        rule.id === insertId &&
        rule.feature === (targetType === 'feature' ? target.id : null) &&
        rule.featureGroup === (targetType === 'group' ? target.id : null) &&
        rule.role === (subjectType === 'role' ? subject.id : null) &&
        rule.user === (subjectType === 'user' ? subject.id : null) &&
        rule.level === request.level &&
        rule.priority === request.priority,
    }
  } catch (error) {
    signal?.throwIfAborted()

    return {
      insertId,
      confirmed: false,
      error,
    }
  }
}
