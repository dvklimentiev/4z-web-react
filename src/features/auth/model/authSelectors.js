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
