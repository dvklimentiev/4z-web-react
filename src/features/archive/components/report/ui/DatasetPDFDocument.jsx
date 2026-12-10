import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer'

import { translate } from '../../../../../shared/lib/localization/translate'

import robotoRegular from '../../../../../assets/fonts/roboto/Roboto-Regular.ttf'
import robotoBold from '../../../../../assets/fonts/roboto/Roboto-Bold.ttf'

Font.register({
  family: 'Roboto',

  fonts: [
    {
      src: robotoRegular,
      fontWeight: 400,
    },
    {
      src: robotoBold,
      fontWeight: 700,
    },
  ],
})

Font.registerHyphenationCallback((word) => [word])

const REPORT_COLORS = {
  page: '#ffffff',
  text: '#222222',
  mutedText: '#777777',

  border: '#777777',
  softBorder: '#cccccc',

  surface: '#ffffff',
  mutedSurface: '#fafafa',
  tableHeader: '#eeeeee',

  warningText: '#7a5200',
  warningBorder: '#e1b84b',
  warningSurface: '#fff8dc',
}

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingRight: 28,
    paddingBottom: 42,
    paddingLeft: 28,

    fontFamily: 'Roboto',
    fontSize: 8,

    color: REPORT_COLORS.text,
    backgroundColor: REPORT_COLORS.page,
  },

  title: {
    marginBottom: 14,

    fontSize: 16,
    fontWeight: 700,
    textAlign: 'center',
  },

  sectionTitle: {
    marginTop: 12,
    marginBottom: 6,

    fontSize: 10,
    fontWeight: 700,
  },

  metadata: {
    padding: 10,

    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: REPORT_COLORS.softBorder,

    backgroundColor: REPORT_COLORS.mutedSurface,
  },

  metadataRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },

  metadataRowLast: {
    marginBottom: 0,
  },

  metadataLabel: {
    width: 125,
    fontWeight: 700,
  },

  metadataValue: {
    flexGrow: 1,
    flexBasis: 0,
  },

  parameters: {
    padding: 8,

    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: REPORT_COLORS.softBorder,

    backgroundColor: REPORT_COLORS.surface,
  },

  parametersText: {
    lineHeight: 1.4,
  },

  table: {
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderStyle: 'solid',
    borderColor: REPORT_COLORS.border,
  },

  tableRow: {
    flexDirection: 'row',
  },

  tableHeader: {
    backgroundColor: REPORT_COLORS.tableHeader,
  },

  tableCell: {
    minHeight: 20,
    padding: 4,

    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderStyle: 'solid',
    borderColor: REPORT_COLORS.border,
  },

  tableHeaderCell: {
    fontWeight: 700,
  },

  timeCell: {
    width: 110,
  },

  valueCell: {
    flexGrow: 1,
    flexBasis: 0,
  },

  empty: {
    padding: 18,

    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: REPORT_COLORS.softBorder,

    color: REPORT_COLORS.mutedText,
    textAlign: 'center',
  },

  warning: {
    marginTop: 8,
    padding: 8,

    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: REPORT_COLORS.warningBorder,

    color: REPORT_COLORS.warningText,
    backgroundColor: REPORT_COLORS.warningSurface,
  },

  footer: {
    position: 'absolute',
    right: 28,
    bottom: 18,
    left: 28,

    color: REPORT_COLORS.mutedText,
    fontSize: 7,
    textAlign: 'center',
  },
})

function MetadataRow({ label, value, isLast = false }) {
  return (
    <View style={[styles.metadataRow, isLast ? styles.metadataRowLast : null]}>
      <Text style={styles.metadataLabel}>{label}:</Text>

      <Text style={styles.metadataValue}>{value || '—'}</Text>
    </View>
  )
}

function ReportTableHeader({ parameters, t }) {
  return (
    <View style={[styles.tableRow, styles.tableHeader]} wrap={false}>
      <Text style={[styles.tableCell, styles.tableHeaderCell, styles.timeCell]}>
        {t('archive.report.labels.time')}
      </Text>

      {parameters.map((parameter) => (
        <Text
          key={String(parameter.id)}
          style={[styles.tableCell, styles.tableHeaderCell, styles.valueCell]}
        >
          {parameter.name}
        </Text>
      ))}
    </View>
  )
}

function ReportTable({ parameters, rows, t }) {
  return (
    <View style={styles.table}>
      <ReportTableHeader parameters={parameters} t={t} />

      {rows.map((row, rowIndex) => (
        <View
          key={`${row.time}-${rowIndex}`}
          style={styles.tableRow}
          wrap={false}
        >
          <Text style={[styles.tableCell, styles.timeCell]}>{row.time}</Text>

          {row.values.map((value, columnIndex) => (
            <Text
              key={`${rowIndex}-${columnIndex}`}
              style={[styles.tableCell, styles.valueCell]}
            >
              {value}
            </Text>
          ))}
        </View>
      ))}
    </View>
  )
}

export default function DatasetPDFDocument({ report, locale }) {
  const t = (key, parameters) => translate(locale, key, parameters)
  const parameterNames = report.parameters
    .map((parameter) => parameter.name)
    .join(', ')

  return (
    <Document title={report.title} subject={report.dataset.name} creator="4Z">
      <Page size="A4" orientation="landscape" style={styles.page} wrap>
        <Text style={styles.title}>{report.title}</Text>

        <View style={styles.metadata}>
          <MetadataRow
            label={t('archive.report.labels.dataset')}
            value={report.dataset.name}
          />

          <MetadataRow
            label={t('archive.report.labels.description')}
            value={report.dataset.description}
          />

          <MetadataRow
            label={t('archive.report.labels.periodStart')}
            value={report.period.start}
          />

          <MetadataRow
            label={t('archive.report.labels.periodEnd')}
            value={report.period.finish}
          />

          <MetadataRow
            label={t('archive.report.labels.level')}
            value={report.settings.level}
          />

          <MetadataRow
            label={t('archive.report.labels.aggregation')}
            value={report.settings.aggregate}
          />

          <MetadataRow
            label={t('archive.report.labels.frequency')}
            value={report.settings.frequency}
          />

          <MetadataRow
            label={t('archive.report.labels.rowCount')}
            value={String(report.summary?.rowCount ?? report.rows.length)}
          />

          <MetadataRow
            label={t('archive.report.labels.generatedAt')}
            value={report.generatedAt}
            isLast
          />
        </View>

        {report.summary?.wasTruncated && (
          <Text style={styles.warning}>
            {t('archive.report.warnings.truncated', {
              count: report.summary.rowCount,
            })}
          </Text>
        )}

        <Text style={styles.sectionTitle}>
          {t('archive.report.sections.parameters')}
        </Text>

        {report.parameters.length ? (
          <View style={styles.parameters}>
            <Text style={styles.parametersText}>{parameterNames}</Text>
          </View>
        ) : (
          <Text style={styles.empty}>
            {t('archive.report.empty.noParameters')}
          </Text>
        )}

        {!!report.parameters.length && (
          <>
            <Text style={styles.sectionTitle}>
              {t('archive.report.sections.values')}
            </Text>

            {report.hasData ? (
              <ReportTable
                parameters={report.parameters}
                rows={report.rows}
                t={t}
              />
            ) : (
              <>
                <View style={styles.table}>
                  <ReportTableHeader parameters={report.parameters} t={t} />
                </View>

                <Text style={styles.empty}>
                  {t('archive.report.empty.noData')}
                </Text>
              </>
            )}
          </>
        )}

        <Text
          style={styles.footer}
          fixed
          render={({ pageNumber, totalPages }) =>
            t('archive.report.footer.page', {
              pageNumber,
              totalPages,
            })
          }
        />
      </Page>
    </Document>
  )
}
