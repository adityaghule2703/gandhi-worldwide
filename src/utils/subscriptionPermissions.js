import { MODULES, PAGES } from 'src/utils/modulePermissions'

export const SUBSCRIPTION_PLANS = {
  BASIC: 'basic',
  PRO: 'pro',
  PREMIUM: 'premium',
}

/**
 * Rules for BASIC plan:
 * - null => whole module allowed
 * - Set  => only listed pages allowed
 * - For modules needing "all except X", use the EXCLUDED set below.
 * - Modules not listed here are NOT allowed.
 */
export const BASIC_ALLOWED = {
  [MODULES.DASHBOARD]: null,
  [MODULES.MASTERS]: null,
  [MODULES.QUOTATION]: null,
  [MODULES.SALES]: null,
  [MODULES.ACCESSORIES_BILLING]: null,
  [MODULES.PURCHASE]: new Set([
    PAGES.PURCHASE.INWARD_STOCK,
    PAGES.PURCHASE.STOCK_TRANSFER,
    PAGES.PURCHASE.STOCK_VERIFICATION,
    PAGES.PURCHASE.UPLOAD_CHALLAN,
  ]),
  [MODULES.ACCOUNT]: new Set([
    PAGES.ACCOUNT.DASHBOARD,
    PAGES.ACCOUNT.RECEIPTS,
    PAGES.ACCOUNT.LEDGERS,
  ]),
  [MODULES.INSURANCE]: new Set([
    PAGES.INSURANCE.DASHBOARD,
    PAGES.INSURANCE.INSURANCE_DETAILS,
  ]),
  // RTO: everything EXCEPT RTO_PAPER ("RTO Punching" uses RTO_PAPER page key)
  [MODULES.RTO]: null,
  // User Management: Roles + User groups only
  [MODULES.USER_MANAGEMENT]: new Set([
    PAGES.ROLES.CREATE_ROLE,
    PAGES.ROLES.ALL_ROLE,
    PAGES.USER.ADD_USER,
    PAGES.USER.USER_LIST,
  ]),
}

/**
 * Pages explicitly EXCLUDED from BASIC even if their module is fully allowed.
 * Currently: RTO Punching (RTO_PAPER) is excluded from RTO.
 */
export const BASIC_EXCLUDED = {
  [MODULES.RTO]: new Set([PAGES.RTO.RTO_PAPER]),
}

/**
 * Rules for PRO plan (same null / Set format as BASIC)
 */
export const PRO_ALLOWED = {
  [MODULES.DASHBOARD]: null,
  [MODULES.MASTERS]: null,
  [MODULES.QUOTATION]: null,
  [MODULES.SALES]: null,
  [MODULES.ACCESSORIES_BILLING]: null,
  [MODULES.CUSTOMERS]: null,

  // Stock management + IDT
  [MODULES.PURCHASE]: new Set([
    PAGES.PURCHASE.INWARD_STOCK,
    PAGES.PURCHASE.STOCK_TRANSFER,
    PAGES.PURCHASE.STOCK_VERIFICATION,
    PAGES.PURCHASE.UPLOAD_CHALLAN,
    PAGES.PURCHASE.STOCK_DASHBOARD,
    PAGES.PURCHASE.STOCK_AVAILABILITY_DASHBOARD,
    PAGES.PURCHASE.PURCHASE_ORDER_DASHBOARD,
  ]),
  [MODULES.STOCK_MOVEMENT]: null,

  // Sales reports / KPI
  [MODULES.SALES_REPORT]: null,

  // Cash module, ledgers, fund management
  [MODULES.ACCOUNT]: new Set([
    PAGES.ACCOUNT.DASHBOARD,
    PAGES.ACCOUNT.RECEIPTS,
    PAGES.ACCOUNT.ALL_RECEIPTS,
    PAGES.ACCOUNT.LEDGERS,
    PAGES.ACCOUNT.EXCHANGE_LEDGER,
    PAGES.ACCOUNT.DEBIT_NOTE,
    PAGES.ACCOUNT.REFUND,
    PAGES.ACCOUNT.CANCELLED_BOOKING,
    PAGES.ACCOUNT.CLAIMS,
    PAGES.ACCOUNT.RECEIPTS_DASHBOARD,
    PAGES.ACCOUNT.REPORT_DASHBOARD,
    PAGES.ACCOUNT.REPORT,
  ]),
  [MODULES.FUND_MANAGEMENT]: null,
  [MODULES.FUND_MASTER]: null,

  // RTO & Insurance
  [MODULES.INSURANCE]: new Set([
    PAGES.INSURANCE.DASHBOARD,
    PAGES.INSURANCE.INSURANCE_DETAILS,
  ]),
  [MODULES.RTO]: null,

  // Stock audit
  [MODULES.STOCK_AUDIT]: null,
  [MODULES.BRANCH_STOCK_AUDIT]: null,

  // Sub dealer
  [MODULES.SUBDEALER]: null,
  [MODULES.SUBDEALER_MASTER]: null,
  [MODULES.SUBDEALER_BOOKING]: null,
  [MODULES.SUBDEALER_ACCOUNT]: null,
  [MODULES.SUBDEALER_REPORT]: null,

  // Buffers & deviations, HR
  [MODULES.KYC_BUFFER]: null,
  [MODULES.HR_MANAGEMENT]: null,
  [MODULES.USER_MANAGEMENT]: new Set([
    PAGES.ROLES.CREATE_ROLE,
    PAGES.ROLES.ALL_ROLE,
    PAGES.USER.ADD_USER,
    PAGES.USER.USER_LIST,
    PAGES.BUFFER_REPORT.BUFFER_LIST,
    PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION,
  ]),
  // Exchange ledger: OTP integration
  [MODULES.HEADER_FEATURES]: new Set([
    PAGES.HEADER_FEATURES.ACCELERATOR_OTP,
    PAGES.HEADER_FEATURES.TODAYS_OTP,
  ]),
  [MODULES.SERVICE_MANAGEMENT]: new Set([PAGES.SERVICE_MANAGEMENT.APPOINTMENT_BOOKING]),
  [MODULES.AUTOVERSE]: null,
}

/**
 * Real /auth/me shape:
 *   data.plan.plan.code  → "BASIC" | "PRO" | "PREMIUM" | ...
 * Fallback: nothing returned => BASIC
 */
export const getSubscriptionPlan = (meData) => {
  const code = meData && meData.plan && meData.plan.plan && meData.plan.plan.code
  if (!code) return SUBSCRIPTION_PLANS.BASIC
  return code.toLowerCase()
}

export const isPageAllowedBySubscription = (plan, moduleKey, pageKey) => {
  if (plan === SUBSCRIPTION_PLANS.PRO) {
    if (!(moduleKey in PRO_ALLOWED)) return false
    const proPages = PRO_ALLOWED[moduleKey]
    return proPages === null || proPages.has(pageKey)
  }

  if (plan !== SUBSCRIPTION_PLANS.BASIC) return true

  // Check explicit exclusions first
  const excluded = BASIC_EXCLUDED[moduleKey]
  if (excluded && excluded.has(pageKey)) return false

  if (!(moduleKey in BASIC_ALLOWED)) return false

  const allowed = BASIC_ALLOWED[moduleKey]
  if (allowed === null) return true // whole module allowed

  return allowed.has(pageKey)
}
