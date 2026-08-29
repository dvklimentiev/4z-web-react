export function getAuthUnitId(authData) {
  const unit = authData?.unit
  const userUnit = authData?.user?.unit

  return (
    unit?.id ??
    unit?.wuid ??
    (typeof unit !== 'object' ? unit : null) ??
    userUnit?.id ??
    userUnit?.wuid ??
    (typeof userUnit !== 'object' ? userUnit : null)
  )
}

export function getAuthUserId(authData) {
  return (
    authData?.user?.id ??
    authData?.user?.uId ??
    authData?.id ??
    authData?.uId ??
    null
  )
}

export function getAuthUnitName(authData) {
  const unit = authData?.unit
  const user = authData?.user
  const userUnit = user?.unit

  const name =
    unit?.name ??
    unit?.units_name ??
    user?.unitName ??
    user?.units_name ??
    userUnit?.name ??
    userUnit?.units_name ??
    authData?.raw?.unit?.name ??
    authData?.raw?.user?.units_name ??
    ''

  return typeof name === 'string' ? name.trim() : ''
}
