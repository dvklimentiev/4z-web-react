export default function validateRole({ name }) {
  const errors = {}
  const normalizedName = name.trim()

  if (!normalizedName) {
    errors.name = 'accessRoles.form.validation.nameRequired'
  } else if (normalizedName.length > 255) {
    errors.name = 'accessRoles.form.validation.nameTooLong'
  }

  return errors
}
