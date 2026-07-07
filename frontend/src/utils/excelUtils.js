import * as XLSX from 'xlsx'

/**
 * Shared style helpers for xlsx workbook cells
 */
const STYLES = {
  header: { font: { bold: true, color: { rgb: 'FFFFFF' }, sz: 11 }, fill: { fgColor: { rgb: '0D1B2A' } }, alignment: { horizontal: 'center', vertical: 'center', wrapText: true }, border: { bottom: { style: 'medium', color: { rgb: '2ECC71' } } } },
  subheader: { font: { bold: true, sz: 10, color: { rgb: '1E293B' } }, fill: { fgColor: { rgb: 'F1F5F9' } }, alignment: { horizontal: 'left', vertical: 'center' } },
  accent: { font: { bold: true, sz: 10, color: { rgb: '2ECC71' } }, fill: { fgColor: { rgb: '0D1B2A' } }, alignment: { horizontal: 'center' } },
  tealAccent: { font: { bold: true, sz: 10, color: { rgb: '0FA3B1' } }, fill: { fgColor: { rgb: '0D1B2A' } }, alignment: { horizontal: 'center' } },
  bold: { font: { bold: true, sz: 10 }, alignment: { horizontal: 'left' } },
  number: { alignment: { horizontal: 'right' }, numFmt: '#,##0.00' },
  percent: { alignment: { horizontal: 'right' }, numFmt: '0.0"%"' },
  evenRow: { fill: { fgColor: { rgb: 'F8FAFC' } } },
  oddRow: { fill: { fgColor: { rgb: 'FFFFFF' } } },
  calcRow: { font: { bold: true }, fill: { fgColor: { rgb: 'E0F7FA' } }, alignment: { horizontal: 'right' } },
  good: { font: { color: { rgb: '16A34A' }, bold: true } },
  warning: { font: { color: { rgb: 'CA8A04' }, bold: true } },
  bad: { font: { color: { rgb: 'DC2626' }, bold: true } },
}

function cell(value, style = {}) {
  return { v: value, t: typeof value === 'number' ? 'n' : 's', s: style }
}

function blankRow(cols = 5) {
  return Array(cols).fill(cell(''))
}

function addSheet(wb, sheetName, rows, colWidths = []) {
  const ws = XLSX.utils.aoa_to_sheet(rows)
  if (colWidths.length) {
    ws['!cols'] = colWidths.map(w => ({ wch: w }))
  }
  XLSX.utils.book_append_sheet(wb, ws, sheetName.slice(0, 31))
}

/**
 * exportToolResultExcel
 * For ESG scoring tools — exports domain breakdown, score summary, tips
 */
export function exportToolResultExcel({ toolName, result }) {
  const wb = XLSX.utils.book_new()
  const { score, domain_scores, maturity, improvement_tips } = result

  // ── Summary sheet ──────────────────────────────────────────────────────────
  const summaryRows = [
    [cell('ECO ECOSYSTEM — ' + toolName.toUpperCase(), STYLES.header), cell(''), cell(''), cell('')],
    blankRow(4),
    [cell('OVERALL SCORE', STYLES.subheader), cell(''), cell(''), cell('')],
    [cell('Score', STYLES.bold), cell(`${score?.toFixed(1) || '0.0'}%`, STYLES.accent), cell(''), cell('')],
    [cell('Maturity Level', STYLES.bold), cell(maturity?.label || '—', STYLES.bold), cell(''), cell('')],
    [cell('Description', STYLES.bold), cell(maturity?.description || '—'), cell(''), cell('')],
    blankRow(4),
    [cell('Generated', STYLES.bold), cell(new Date().toLocaleDateString('en-GB')), cell(''), cell('')],
    [cell('Tool', STYLES.bold), cell(toolName), cell(''), cell('')],
  ]

  addSheet(wb, 'Summary', summaryRows, [30, 40, 20, 20])

  // ── Domain breakdown sheet ─────────────────────────────────────────────────
  if (domain_scores && Object.keys(domain_scores).length > 0) {
    const domainRows = [
      [cell('Domain', STYLES.header), cell('Score (%)', STYLES.header), cell('Raw Value', STYLES.header), cell('Rating', STYLES.header)],
    ]

    Object.entries(domain_scores).forEach(([key, val], i) => {
      const label = typeof val === 'object' ? (val.label || key.replace(/_/g, ' ')) : key.replace(/_/g, ' ')
      const pct = typeof val === 'object' ? (val.percentage || 0) : (typeof val === 'number' ? val * 20 : 0)
      const raw = typeof val === 'object' ? val.raw : val
      const rowStyle = i % 2 === 0 ? STYLES.evenRow : STYLES.oddRow
      const ratingStyle = pct >= 70 ? STYLES.good : pct >= 40 ? STYLES.warning : STYLES.bad
      const rating = pct >= 70 ? 'Strong' : pct >= 40 ? 'Developing' : 'Needs Attention'

      domainRows.push([
        cell(label, { ...rowStyle, ...STYLES.bold }),
        cell(parseFloat(pct.toFixed(1)), { ...rowStyle, ...STYLES.percent }),
        cell(raw !== undefined ? raw : '—', rowStyle),
        cell(rating, { ...rowStyle, ...ratingStyle }),
      ])
    })

    addSheet(wb, 'Domain Breakdown', domainRows, [35, 15, 15, 20])
  }

  // ── Improvement tips sheet ─────────────────────────────────────────────────
  if (improvement_tips?.length > 0) {
    const tipsRows = [
      [cell('#', STYLES.header), cell('Recommended Action', STYLES.header), cell(''), cell('')],
      ...improvement_tips.map((tip, i) => [
        cell(i + 1, { ...STYLES.bold, alignment: { horizontal: 'center' } }),
        cell(tip),
        cell(''), cell(''),
      ])
    ]
    addSheet(wb, 'Improvement Tips', tipsRows, [5, 80, 5, 5])
  }

  XLSX.writeFile(wb, `${toolName.replace(/\s+/g, '_')}_Results_${new Date().toISOString().split('T')[0]}.xlsx`)
}

/**
 * exportCarbonFootprintExcel
 * Dedicated export for the Carbon Footprint tool with scope breakdown
 */
export function exportCarbonFootprintExcel({ result }) {
  const wb = XLSX.utils.book_new()
  const ds = result.domain_scores || {}

  const rows = [
    [cell('ECO ECOSYSTEM — CARBON FOOTPRINT REPORT', STYLES.header), cell(''), cell(''), cell('')],
    blankRow(4),
    [cell('EMISSIONS BY SCOPE', STYLES.subheader), cell(''), cell(''), cell('')],
    [cell('Scope', STYLES.header), cell('Description', STYLES.header), cell('Emissions (kg CO₂e)', STYLES.header), cell('% of Total', STYLES.header)],
    [
      cell('Scope 1', { ...STYLES.bold, font: { ...STYLES.bold.font, color: { rgb: 'DC2626' } } }),
      cell('Direct emissions from owned/controlled sources'),
      cell(ds.scope1 || 0, STYLES.number),
      cell(ds.total ? parseFloat(((ds.scope1/ds.total)*100).toFixed(1)) : 0, STYLES.percent),
    ],
    [
      cell('Scope 2', { ...STYLES.bold, font: { ...STYLES.bold.font, color: { rgb: 'CA8A04' } } }),
      cell('Indirect emissions from purchased energy'),
      cell(ds.scope2 || 0, STYLES.number),
      cell(ds.total ? parseFloat(((ds.scope2/ds.total)*100).toFixed(1)) : 0, STYLES.percent),
    ],
    [
      cell('Scope 3', { ...STYLES.bold, font: { ...STYLES.bold.font, color: { rgb: '2563EB' } } }),
      cell('All other indirect value chain emissions'),
      cell(ds.scope3 || 0, STYLES.number),
      cell(ds.total ? parseFloat(((ds.scope3/ds.total)*100).toFixed(1)) : 0, STYLES.percent),
    ],
    blankRow(4),
    [cell('TOTAL FOOTPRINT', STYLES.header), cell(''), cell(ds.total || 0, { ...STYLES.number, ...STYLES.accent }), cell('100%')],
    blankRow(4),
    [cell('Report Date', STYLES.bold), cell(new Date().toLocaleDateString('en-GB')), cell(''), cell('')],
  ]

  addSheet(wb, 'Carbon Footprint', rows, [15, 50, 25, 15])
  XLSX.writeFile(wb, `Carbon_Footprint_Report_${new Date().toISOString().split('T')[0]}.xlsx`)
}

/**
 * exportFinancialsExcel
 * For Business Plan and QDB/IFRS financial tables
 */
export function exportFinancialsExcel({ title, financials, type = 'business_plan' }) {
  const wb = XLSX.utils.book_new()
  const YEARS = ['Year 1', 'Year 2', 'Year 3']

  const calcDerived = (year) => {
    const rev = parseFloat(financials?.revenue?.[year]) || 0
    const cogs = parseFloat(financials?.cogs?.[year]) || 0
    const opex = (parseFloat(financials?.operating_expenses?.[year]) || 0) +
                 (parseFloat(financials?.sales_marketing?.[year]) || 0) +
                 (parseFloat(financials?.general_admin?.[year]) || 0) +
                 (parseFloat(financials?.rd_expenses?.[year]) || 0)
    return {
      gross_profit: rev - cogs,
      gross_margin: rev > 0 ? (rev - cogs) / rev : 0,
      ebitda: rev - cogs - opex,
    }
  }

  // P&L sheet
  const plRows = [
    [cell(title?.toUpperCase() || 'FINANCIAL PROJECTIONS', STYLES.header), ...YEARS.map(y => cell(y, STYLES.header))],
    blankRow(4),
    [cell('REVENUE', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Revenue', STYLES.bold), ...YEARS.map(y => cell(parseFloat(financials?.revenue?.[y]) || 0, STYLES.number))],
    [cell('Cost of Goods Sold', STYLES.bold), ...YEARS.map(y => cell(parseFloat(financials?.cogs?.[y]) || 0, STYLES.number))],
    [cell('Gross Profit', STYLES.calcRow), ...YEARS.map(y => cell(calcDerived(y).gross_profit, { ...STYLES.calcRow, ...STYLES.number }))],
    [cell('Gross Margin %', STYLES.calcRow), ...YEARS.map(y => cell(calcDerived(y).gross_margin, { ...STYLES.calcRow, numFmt: '0.0%' }))],
    blankRow(4),
    [cell('OPERATING EXPENSES', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Operating Expenses', STYLES.bold), ...YEARS.map(y => cell(parseFloat(financials?.operating_expenses?.[y]) || 0, STYLES.number))],
    blankRow(4),
    [cell('PROFITABILITY', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('EBITDA', { ...STYLES.calcRow, font: { bold: true, sz: 11, color: { rgb: '0D1B2A' } } }), ...YEARS.map(y => cell(calcDerived(y).ebitda, { ...STYLES.calcRow, ...STYLES.number }))],
    blankRow(4),
    [cell('OTHER METRICS', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Headcount (FTE)', STYLES.bold), ...YEARS.map(y => cell(parseFloat(financials?.headcount?.[y]) || 0, { alignment: { horizontal: 'right' } }))],
    [cell('Capital Expenditure', STYLES.bold), ...YEARS.map(y => cell(parseFloat(financials?.capex?.[y]) || 0, STYLES.number))],
    [cell('Funding Required', STYLES.bold), ...YEARS.map(y => cell(parseFloat(financials?.funding_required?.[y]) || 0, STYLES.number))],
    blankRow(4),
    [cell('Generated', STYLES.bold), cell(new Date().toLocaleDateString('en-GB')), cell(''), cell('')],
  ]

  addSheet(wb, 'Financial Projections', plRows, [35, 20, 20, 20])
  XLSX.writeFile(wb, `${(title || 'Financials').replace(/\s+/g,'_')}_${new Date().toISOString().split('T')[0]}.xlsx`)
}

/**
 * exportIFRSExcel
 * For QDB & IFRS page — exports both income statement and balance sheet
 */
export function exportIFRSExcel({ finData }) {
  const wb = XLSX.utils.book_new()
  const YEARS = ['Year 1', 'Year 2', 'Year 3']

  const val = (key, year) => parseFloat(finData?.[key]?.[year]) || 0

  // Income Statement
  const isRows = [
    [cell('IFRS INCOME STATEMENT (P&L)', STYLES.header), ...YEARS.map(y => cell(y, STYLES.header))],
    blankRow(4),
    [cell('Revenue', STYLES.bold), ...YEARS.map(y => cell(val('revenue',y), STYLES.number))],
    [cell('Cost of Revenue', STYLES.bold), ...YEARS.map(y => cell(val('cogs',y), STYLES.number))],
    [cell('Gross Profit', STYLES.calcRow), ...YEARS.map(y => cell(val('revenue',y)-val('cogs',y), {...STYLES.calcRow,...STYLES.number}))],
    blankRow(4),
    [cell('OPERATING EXPENSES', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Sales & Marketing', STYLES.bold), ...YEARS.map(y => cell(val('sales_marketing',y), STYLES.number))],
    [cell('General & Administrative', STYLES.bold), ...YEARS.map(y => cell(val('general_admin',y), STYLES.number))],
    [cell('Research & Development', STYLES.bold), ...YEARS.map(y => cell(val('rd_expenses',y), STYLES.number))],
    [cell('Total Operating Expenses', STYLES.calcRow), ...YEARS.map(y => cell(val('sales_marketing',y)+val('general_admin',y)+val('rd_expenses',y), {...STYLES.calcRow,...STYLES.number}))],
    blankRow(4),
    [cell('EBIT (Operating Profit)', {...STYLES.calcRow, font:{bold:true,sz:11}}), ...YEARS.map(y => {
      const gp = val('revenue',y)-val('cogs',y)
      const opex = val('sales_marketing',y)+val('general_admin',y)+val('rd_expenses',y)
      return cell(gp-opex, {...STYLES.calcRow,...STYLES.number})
    })],
    blankRow(4),
    [cell('Finance Costs (Interest)', STYLES.bold), ...YEARS.map(y => cell(val('interest_expense',y), STYLES.number))],
    [cell('Income Tax Expense', STYLES.bold), ...YEARS.map(y => cell(val('tax',y), STYLES.number))],
    blankRow(4),
    [cell('NET PROFIT / (LOSS)', {...STYLES.header, fill:{fgColor:{rgb:'0FA3B1'}}}), ...YEARS.map(y => {
      const gp = val('revenue',y)-val('cogs',y)
      const opex = val('sales_marketing',y)+val('general_admin',y)+val('rd_expenses',y)
      const ebit = gp-opex
      const net = ebit - val('interest_expense',y) - val('tax',y)
      return cell(net, {...STYLES.calcRow,...STYLES.number})
    })],
  ]
  addSheet(wb, 'Income Statement', isRows, [35, 20, 20, 20])

  // Balance Sheet
  const bsRows = [
    [cell('IFRS BALANCE SHEET', STYLES.header), ...YEARS.map(y => cell(y, STYLES.header))],
    blankRow(4),
    [cell('CURRENT ASSETS', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Cash & Cash Equivalents', STYLES.bold), ...YEARS.map(y => cell(val('cash',y), STYLES.number))],
    [cell('Trade & Other Receivables', STYLES.bold), ...YEARS.map(y => cell(val('receivables',y), STYLES.number))],
    [cell('Inventory', STYLES.bold), ...YEARS.map(y => cell(val('inventory',y), STYLES.number))],
    [cell('Other Current Assets', STYLES.bold), ...YEARS.map(y => cell(val('other_current',y), STYLES.number))],
    [cell('Total Current Assets', STYLES.calcRow), ...YEARS.map(y => cell(val('cash',y)+val('receivables',y)+val('inventory',y)+val('other_current',y), {...STYLES.calcRow,...STYLES.number}))],
    blankRow(4),
    [cell('NON-CURRENT ASSETS', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Property, Plant & Equipment (net)', STYLES.bold), ...YEARS.map(y => cell(val('ppe',y), STYLES.number))],
    [cell('Intangible Assets', STYLES.bold), ...YEARS.map(y => cell(val('intangibles',y), STYLES.number))],
    [cell('Total Non-Current Assets', STYLES.calcRow), ...YEARS.map(y => cell(val('ppe',y)+val('intangibles',y), {...STYLES.calcRow,...STYLES.number}))],
    blankRow(4),
    [cell('TOTAL ASSETS', STYLES.header), ...YEARS.map(y => {
      const ca = val('cash',y)+val('receivables',y)+val('inventory',y)+val('other_current',y)
      const nca = val('ppe',y)+val('intangibles',y)
      return cell(ca+nca, {...STYLES.calcRow,...STYLES.number,...STYLES.accent})
    })],
    blankRow(4),
    [cell('CURRENT LIABILITIES', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Trade & Other Payables', STYLES.bold), ...YEARS.map(y => cell(val('payables',y), STYLES.number))],
    [cell('Short-term Borrowings', STYLES.bold), ...YEARS.map(y => cell(val('short_term_debt',y), STYLES.number))],
    [cell('Total Current Liabilities', STYLES.calcRow), ...YEARS.map(y => cell(val('payables',y)+val('short_term_debt',y), {...STYLES.calcRow,...STYLES.number}))],
    blankRow(4),
    [cell('Long-term Borrowings', STYLES.bold), ...YEARS.map(y => cell(val('long_term_debt',y), STYLES.number))],
    [cell('TOTAL LIABILITIES', STYLES.header), ...YEARS.map(y => cell(val('payables',y)+val('short_term_debt',y)+val('long_term_debt',y), {...STYLES.calcRow,...STYLES.number}))],
    blankRow(4),
    [cell('EQUITY', STYLES.subheader), ...YEARS.map(() => cell(''))],
    [cell('Share Capital', STYLES.bold), ...YEARS.map(y => cell(val('share_capital',y), STYLES.number))],
    [cell('Retained Earnings', STYLES.bold), ...YEARS.map(y => cell(val('retained_earnings',y), STYLES.number))],
    [cell('TOTAL EQUITY', STYLES.header), ...YEARS.map(y => cell(val('share_capital',y)+val('retained_earnings',y), {...STYLES.calcRow,...STYLES.number,...STYLES.tealAccent}))],
  ]
  addSheet(wb, 'Balance Sheet', bsRows, [38, 20, 20, 20])

  XLSX.writeFile(wb, `IFRS_Financial_Statements_${new Date().toISOString().split('T')[0]}.xlsx`)
}