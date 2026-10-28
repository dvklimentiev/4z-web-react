export default function validateFeatureGroup(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'accessFeatureGroupForm.nameRequired'
  } else if (values.name.trim().length > 255) {
    errors.name = 'accessFeatureGroupForm.nameLength'
  }

  if (values.fullName.trim().length > 255) {
    errors.fullName = 'accessFeatureGroupForm.fullNameLength'
  }

  return errors
}
