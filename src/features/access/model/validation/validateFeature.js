export default function validateFeature(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'accessFeatureForm.validation.nameRequired'
  } else if (values.name.trim().length > 255) {
    errors.name = 'accessFeatureForm.validation.nameLength'
  }

  if (values.fullName.trim().length > 255) {
    errors.fullName = 'accessFeatureForm.validation.fullNameLength'
  }

  return errors
}
