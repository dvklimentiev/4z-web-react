import { translate } from '../../../../../shared/lib/localization'

const MAX_REPORT_TITLE_LENGTH = 200
const MAX_FILE_NAME_LENGTH = 120
const MAX_PARAMETER_NAME_LENGTH = 100

function createValidationError(code, parameters = {}) {
  return {
    code,
    parameters,
  }
}

const INVALID_FILE_NAME_CHARACTERS = '<>:"/\\|?*'

const RESERVED_FILE_NAME_PATTERN =
  /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i

function isInvalidFileNameCharacter(character) {
  return (
    INVALID_FILE_NAME_CHARACTERS.includes(character) ||
    character.charCodeAt(0) < 32
  )
}

function hasInvalidFileNameCharacters(value) {
  return Array.from(value).some(isInvalidFileNameCharacter)
}

function replaceInvalidFileNameCharacters(value) {
  return Array.from(value, (character) =>
    isInvalidFileNameCharacter(character) ? '_' : character,
  ).join('')
}

function parseLocalDate(value) {
  if (typeof value !== 'string') {
    return null
  }

  const normalizedValue = value.trim().replace(' ', 'T')

  const match = normalizedValue.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/,
  )

  if (!match) {
    return null
  }

  const [
    ,
    year,
    month,
    day,
    hours,
    minutes,
    seconds = '0',
    milliseconds = '0',
  ] = match

  const normalizedMilliseconds = Number(milliseconds.padEnd(3, '0'))

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hours),
    Number(minutes),
    Number(seconds),
    normalizedMilliseconds,
  )

  const isValid =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day) &&
    date.getHours() === Number(hours) &&
    date.getMinutes() === Number(minutes) &&
    date.getSeconds() === Number(seconds) &&
    date.getMilliseconds() === normalizedMilliseconds

  return isValid ? date : null
}

function formatLocalDate(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return (
    `${date.getFullYear()}-` +
    `${pad(date.getMonth() + 1)}-` +
    `${pad(date.getDate())}T` +
    `${pad(date.getHours())}:` +
    `${pad(date.getMinutes())}:` +
    `${pad(date.getSeconds())}`
  )
}

function normalizeFileName(value) {
  const fileName = typeof value === 'string' ? value.trim() : ''

  return fileName.replace(/\.pdf$/i, '').trim()
}

function validateParameters(parameters, fieldErrors) {
  if (!Array.isArray(parameters)) {
    fieldErrors.parameters = createValidationError('parametersInvalid')
    return []
  }

  const includedParameters = parameters.filter(
    (parameter) => parameter.isIncluded,
  )

  if (!includedParameters.length) {
    fieldErrors.parameters = createValidationError('parameterRequired')
    return []
  }

  const ids = new Set()
  const result = []

  for (const parameter of includedParameters) {
    const id = Number(parameter.id)
    const name =
      typeof parameter.displayName === 'string'
        ? parameter.displayName.trim()
        : ''

    if (!Number.isFinite(id) || id <= 0) {
      fieldErrors.parameters = createValidationError('parameterInvalid')
      return []
    }

    if (ids.has(id)) {
      fieldErrors.parameters = createValidationError('parameterDuplicate')
      return []
    }

    if (!name) {
      fieldErrors.parameters = createValidationError('parameterNamesRequired')
      return []
    }

    if (name.length > MAX_PARAMETER_NAME_LENGTH) {
      fieldErrors.parameters = createValidationError('parameterNameTooLong', {
        max: MAX_PARAMETER_NAME_LENGTH,
      })

      return []
    }

    ids.add(id)

    result.push({
      id,
      name,
    })
  }

  return result
}

function createDefaultFileName(value) {
  const normalizedValue = normalizeFileName(value)

  const sanitizedValue = replaceInvalidFileNameCharacters(normalizedValue)
    .replace(/[. ]+$/g, '')
    .slice(0, MAX_FILE_NAME_LENGTH)

  if (!sanitizedValue || RESERVED_FILE_NAME_PATTERN.test(sanitizedValue)) {
    return 'report'
  }

  return sanitizedValue
}

function normalizeInitialDate(value) {
  const date = parseLocalDate(value)

  return date ? formatLocalDate(date) : ''
}

function createInitialParameters(proxy, settings, locale) {
  const ids = Array.isArray(proxy?.ids) ? proxy.ids : []
  const names = Array.isArray(proxy?.names) ? proxy.names : []

  const hasSavedSettings =
    settings && typeof settings === 'object' && !Array.isArray(settings)

  const savedParameters = Array.isArray(settings?.parameters)
    ? settings.parameters
    : []

  const savedParametersById = new Map(
    savedParameters.map((parameter) => [Number(parameter.id), parameter]),
  )

  return ids.map((id, index) => {
    const originalName =
      typeof names[index] === 'string' && names[index].trim()
        ? names[index].trim()
        : translate(locale, 'archive.parameters.defaultName', { id })

    const savedParameter = savedParametersById.get(Number(id))

    return {
      id,
      originalName,
      displayName:
        typeof savedParameter?.name === 'string'
          ? savedParameter.name
          : originalName,
      isIncluded: hasSavedSettings ? Boolean(savedParameter) : true,
    }
  })
}

export default class DatasetReportSettingsModel {
  createInitialData({
    locale,
    dataset = null,
    proxy = null,
    settings = null,
  } = {}) {
    const defaultDatasetName = translate(
      locale,
      'archive.reportSettings.defaults.datasetName',
    )
    const datasetName =
      typeof dataset?.name === 'string' && dataset.name.trim()
        ? dataset.name.trim()
        : defaultDatasetName

    const defaultReportTitle = translate(
      locale,
      'archive.reportSettings.defaults.reportTitle',
      { datasetName },
    ).slice(0, MAX_REPORT_TITLE_LENGTH)

    const hasSavedSettings =
      settings && typeof settings === 'object' && !Array.isArray(settings)

    return {
      reportTitle:
        hasSavedSettings && typeof settings.reportTitle === 'string'
          ? settings.reportTitle
          : defaultReportTitle,

      fileName:
        hasSavedSettings && typeof settings.fileName === 'string'
          ? settings.fileName
          : createDefaultFileName(datasetName),

      dateStart: normalizeInitialDate(
        hasSavedSettings ? settings.dateStart : proxy?.dateStart,
      ),

      dateFinish: normalizeInitialDate(
        hasSavedSettings ? settings.dateFinish : proxy?.dateFinish,
      ),

      parameters: createInitialParameters(proxy, settings, locale),
    }
  }

  createConfig(state) {
    if (!state || typeof state !== 'object' || Array.isArray(state)) {
      throw new Error()
    }

    const fieldErrors = {}

    const reportTitle =
      typeof state.reportTitle === 'string' ? state.reportTitle.trim() : ''

    const fileName = normalizeFileName(state.fileName)

    if (!reportTitle) {
      fieldErrors.reportTitle = createValidationError('reportTitleRequired')
    } else if (reportTitle.length > MAX_REPORT_TITLE_LENGTH) {
      fieldErrors.reportTitle = createValidationError('reportTitleTooLong', {
        max: MAX_REPORT_TITLE_LENGTH,
      })
    }

    if (!fileName) {
      fieldErrors.fileName = createValidationError('fileNameRequired')
    } else if (fileName.length > MAX_FILE_NAME_LENGTH) {
      fieldErrors.fileName = createValidationError('fileNameTooLong', {
        max: MAX_FILE_NAME_LENGTH,
      })
    } else if (hasInvalidFileNameCharacters(fileName)) {
      fieldErrors.fileName = createValidationError('fileNameInvalidCharacters')
    } else if (/[. ]$/.test(fileName)) {
      fieldErrors.fileName = createValidationError('fileNameInvalidEnding')
    } else if (RESERVED_FILE_NAME_PATTERN.test(fileName)) {
      fieldErrors.fileName = createValidationError('fileNameReserved')
    }

    const dateStart = parseLocalDate(state.dateStart)
    const dateFinish = parseLocalDate(state.dateFinish)

    if (!dateStart) {
      fieldErrors.dateStart = createValidationError('dateStartInvalid')
    }

    if (!dateFinish) {
      fieldErrors.dateFinish = createValidationError('dateFinishInvalid')
    }

    if (dateStart && dateFinish && dateStart >= dateFinish) {
      fieldErrors.dateFinish = createValidationError('dateRangeInvalid')
    }

    const parameters = validateParameters(state.parameters, fieldErrors)

    if (Object.keys(fieldErrors).length) {
      return {
        isValid: false,
        fieldErrors,
        config: null,
      }
    }

    return {
      isValid: true,
      fieldErrors: {},
      config: {
        reportTitle,
        fileName,
        dateStart: formatLocalDate(dateStart),
        dateFinish: formatLocalDate(dateFinish),
        parameters,
      },
    }
  }
}
