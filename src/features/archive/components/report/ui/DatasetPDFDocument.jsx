import {
  Document,
  Font,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer'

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

function ReportTableHeader({ parameters }) {
  return (
    <View style={[styles.tableRow, styles.tableHeader]} wrap={false}>
      <Text style={[styles.tableCell, styles.tableHeaderCell, styles.timeCell]}>
        Время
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

function ReportTable({ parameters, rows }) {
  return (
    <View style={styles.table}>
      <ReportTableHeader parameters={parameters} />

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

export default function DatasetPDFDocument({ report }) {
  const parameterNames = report.parameters
    .map((parameter) => parameter.name)
    .join(', ')

  return (
    <Document title={report.title} subject={report.dataset.name} creator="4Z">
      <Page size="A4" orientation="landscape" style={styles.page} wrap>
        <Text style={styles.title}>{report.title}</Text>

        <View style={styles.metadata}>
          <MetadataRow label="Набор данных" value={report.dataset.name} />

          <MetadataRow label="Описание" value={report.dataset.description} />

          <MetadataRow label="Начало периода" value={report.period.start} />

          <MetadataRow label="Конец периода" value={report.period.finish} />

          <MetadataRow label="Уровень" value={report.settings.level} />

          <MetadataRow label="Агрегация" value={report.settings.aggregate} />

          <MetadataRow label="Частота" value={report.settings.frequency} />

          <MetadataRow
            label="Строк в отчёте"
            value={String(report.summary?.rowCount ?? report.rows.length)}
          />

          <MetadataRow
            label="Дата формирования"
            value={report.generatedAt}
            isLast
          />
        </View>

        {report.summary?.wasTruncated && (
          <Text style={styles.warning}>
            Количество записей достигло ограничения экспорта —{' '}
            {report.summary.rowCount}. Часть данных могла не попасть в отчёт.
            Уменьшите выбранный период.
          </Text>
        )}

        <Text style={styles.sectionTitle}>Выбранные параметры</Text>

        {report.parameters.length ? (
          <View style={styles.parameters}>
            <Text style={styles.parametersText}>{parameterNames}</Text>
          </View>
        ) : (
          <Text style={styles.empty}>
            Параметры для формирования отчёта не выбраны.
          </Text>
        )}

        {!!report.parameters.length && (
          <>
            <Text style={styles.sectionTitle}>Значения</Text>

            {report.hasData ? (
              <ReportTable parameters={report.parameters} rows={report.rows} />
            ) : (
              <>
                <View style={styles.table}>
                  <ReportTableHeader parameters={report.parameters} />
                </View>

                <Text style={styles.empty}>
                  За выбранный период данные отсутствуют.
                </Text>
              </>
            )}
          </>
        )}

        <Text
          style={styles.footer}
          fixed
          render={({ pageNumber, totalPages }) =>
            `Страница ${pageNumber} из ${totalPages}`
          }
        />
      </Page>
    </Document>
  )
}
