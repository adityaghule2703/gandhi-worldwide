// import { MODULES, PAGES } from 'src/utils/modulePermissions'

// // Pages that are not part of modulePermissions.js
// export const EXTRA_PAGES = {
//     APPOINTMENT: ['SERVICE MANAGEMENT', 'Service Appointment Booking'],
//     AUTOVERSE: ['AUTOVERSE', 'Autoverse Dashboard'],
// }

// export const SUBSCRIPTION_PLANS = {
//     BASIC: 'basic',
//     PRO: 'pro',
//     PREMIUM: 'premium',
// }

// /**
//  * Rules for BASIC plan:
//  * - null => whole module allowed
//  * - Set  => only listed pages allowed
//  * - For modules needing "all except X", use the EXCLUDED set below.
//  * - Modules not listed here are NOT allowed.
//  */
// export const BASIC_ALLOWED = {
//     [MODULES.DASHBOARD]: null,
//     [MODULES.MASTERS]: null,
//     [MODULES.QUOTATION]: null,
//     [MODULES.SALES]: null,
//     [MODULES.ACCESSORIES_BILLING]: null,
//     [MODULES.PURCHASE]: new Set([
//         PAGES.PURCHASE.INWARD_STOCK,
//         PAGES.PURCHASE.STOCK_TRANSFER,
//         PAGES.PURCHASE.STOCK_VERIFICATION,
//         PAGES.PURCHASE.UPLOAD_CHALLAN,
//     ]),
//     [MODULES.ACCOUNT]: new Set([
//         PAGES.ACCOUNT.DASHBOARD,
//         PAGES.ACCOUNT.RECEIPTS,
//         PAGES.ACCOUNT.LEDGERS,
//     ]),
//     [MODULES.INSURANCE]: new Set([
//         PAGES.INSURANCE.DASHBOARD,
//         PAGES.INSURANCE.INSURANCE_DETAILS,
//     ]),
//     // RTO: everything EXCEPT RTO_PAPER ("RTO Punching" uses RTO_PAPER page key)
//     [MODULES.RTO]: null,
//     // User Management: Roles + User groups only
//     [MODULES.USER_MANAGEMENT]: new Set([
//         PAGES.ROLES.CREATE_ROLE,
//         PAGES.ROLES.ALL_ROLE,
//         PAGES.USER.ADD_USER,
//         PAGES.USER.USER_LIST,
//     ]),
// }

// /**
//  * Pages explicitly EXCLUDED from BASIC even if their module is fully allowed.
//  * Currently: RTO Punching (RTO_PAPER) is excluded from RTO.
//  */
// export const BASIC_EXCLUDED = {
//     [MODULES.RTO]: new Set([PAGES.RTO.RTO_PAPER]),
// }

// /**
//  * Rules for PRO plan (same null / Set format as BASIC)
//  * Source: Gandhi_Pro_Module.xlsx -> ONLY what is listed there is allowed.
//  * Anything not listed here is hidden in the sidebar AND in the
//  * Create Role / Add User permission screens.
//  */
// export const PRO_ALLOWED = {
//     [MODULES.DASHBOARD]: null,

//     // MULTIPLE LOCATION - dealership, branches, godowns
//     [MODULES.MASTERS]: new Set([
//         PAGES.MASTERS.LOCATION,
//         PAGES.MASTERS.GODOWNS_MASTER,
//     ]),

//     // STOCK MGMT - inward, transfer, stock availability dash, PO dashboard, statistic dashboard, IDT
//     [MODULES.PURCHASE]: new Set([
//         PAGES.PURCHASE.INWARD_STOCK,
//         PAGES.PURCHASE.STOCK_TRANSFER,
//         PAGES.PURCHASE.STOCK_AVAILABILITY_DASHBOARD,
//         PAGES.PURCHASE.PURCHASE_ORDER_DASHBOARD,
//         PAGES.PURCHASE.STOCK_DASHBOARD,
//     ]),
//     [MODULES.STOCK_MOVEMENT]: null, // IDT

//     // QUOTATION - issue quotation, dashboard
//     [MODULES.QUOTATION]: null,

//     // SALES - booking form, delivery challan, customer invoice, helmet invoice
//     [MODULES.SALES]: new Set([
//         PAGES.SALES.NEW_BOOKING,
//         PAGES.SALES.ALL_BOOKING,
//         PAGES.SALES.DELIVERY_CHALLAN,
//         PAGES.SALES.GST_INVOICE,
//         PAGES.SALES.HELMET_INVOICE,
//     ]),

//     // CUSTOMER LEDGER + EXCHANGE LEDGER - ledger view, outstanding dashboard,
//     // debit notes, booking cancellation claims
//     [MODULES.ACCOUNT]: new Set([
//         PAGES.ACCOUNT.DASHBOARD,
//         PAGES.ACCOUNT.RECEIPTS,
//         PAGES.ACCOUNT.LEDGERS,
//         PAGES.ACCOUNT.EXCHANGE_LEDGER,
//         PAGES.ACCOUNT.DEBIT_NOTE,
//         PAGES.ACCOUNT.CANCELLED_BOOKING,
//         PAGES.ACCOUNT.CLAIMS,
//     ]),

//     // CUSTOMER DATABASE
//     [MODULES.CUSTOMERS]: null,

//     // CASH MODULE + FUND MANAGEMENT - cash book, receipts, vouchers,
//     // contra vouchers, other receipts, receipt approval, day book
//     [MODULES.FUND_MANAGEMENT]: new Set([
//         PAGES.FUND_MANAGEMENT.CASH_VOUCHER,
//         PAGES.FUND_MANAGEMENT.CONTRA_VOUCHER,
//         PAGES.FUND_MANAGEMENT.CONTRA_APPROVAL,
//         PAGES.FUND_MANAGEMENT.WORKSHOP_CASH_RECEIPT,
//         PAGES.FUND_MANAGEMENT.ALL_CASH_RECEIPT,
//         PAGES.FUND_MANAGEMENT.CASH_BOOK,
//         PAGES.FUND_MANAGEMENT.DAY_BOOK,
//     ]),

//     // RTO & INSURANCE (tick only) - policy no updation, RTO process, dashboard, HSRP
//     [MODULES.INSURANCE]: new Set([
//         PAGES.INSURANCE.DASHBOARD,
//         PAGES.INSURANCE.INSURANCE_DETAILS,
//     ]),
//     [MODULES.RTO]: new Set([
//         PAGES.RTO.DASHBOARD,
//         PAGES.RTO.RTO_INVOICE,
//         PAGES.RTO.APPLICATION,
//         PAGES.RTO.RTO_PAPER,
//         PAGES.RTO.RTO_TAX,
//         PAGES.RTO.HSRP_ORDERING,
//         PAGES.RTO.HSRP_INSTALLATION,
//         PAGES.RTO.RC_CONFIRMATION,
//         PAGES.RTO.VAHAN_PORTAL,
//     ]),

//     // STOCK AUDIT - upload image, AI scan + manual approval, dashboard & reports
//     [MODULES.STOCK_AUDIT]: null,

//     // ACCESSORIES BILLING
//     [MODULES.ACCESSORIES_BILLING]: null,

//     // SUB DEALER MODULE
//     [MODULES.SUBDEALER_MASTER]: new Set([
//         PAGES.SUBDEALER_MASTER.SUBDEALER_LIST,
//         PAGES.SUBDEALER_MASTER.SUBDEALER_COMMISSION,
//         PAGES.SUBDEALER_MASTER.CALCULATE_COMMISSION,
//     ]),
//     [MODULES.SUBDEALER_BOOKING]: new Set([
//         PAGES.SUBDEALER_BOOKING.NEW_BOOKING,
//         PAGES.SUBDEALER_BOOKING.ALL_BOOKING,
//         PAGES.SUBDEALER_BOOKING.SUBDEALER_INSURANCE_DOWNLOAD,
//     ]),
//     [MODULES.SUBDEALER_ACCOUNT]: null,
//     [MODULES.SUBDEALER_REPORT]: null,

//     // BUFFERS AND DEVIATIONS (no Roles / Users - "User Right Mgmt" is PROPLUS)
//     [MODULES.USER_MANAGEMENT]: new Set([
//         PAGES.BUFFER_REPORT.BUFFER_LIST,
//         PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION,
//     ]),

//     // PERFORMANCE & HR MANAGEMENT
//     [MODULES.SALES_REPORT]: null,
//     [MODULES.HR_MANAGEMENT]: null,

//     // AUTOVERSE - service appointment booking, autoverse dashboard
//     [EXTRA_PAGES.APPOINTMENT[0]]: new Set([
//         EXTRA_PAGES.APPOINTMENT[1],
//     ]),
//     [EXTRA_PAGES.AUTOVERSE[0]]: null,

//     // EXCHANGE LEDGER -> OTP INTEGRATION
//     [MODULES.HEADER_FEATURES]: new Set([
//         PAGES.HEADER_FEATURES.ACCELERATOR_OTP,
//         PAGES.HEADER_FEATURES.TODAYS_OTP,
//     ]),
// }

// /**
//  * Real /auth/me shape:
//  *   data.plan.plan.code  → "BASIC" | "PRO" | "PREMIUM" | ...
//  * Fallback: nothing returned => BASIC
//  */
// export const getSubscriptionPlan = (meData) => {
//     const code = meData && meData.plan && meData.plan.plan && meData.plan.plan.code
//     if (!code) return SUBSCRIPTION_PLANS.BASIC
//     return code.toLowerCase()
// }

// export const isPageAllowedBySubscription = (plan, moduleKey, pageKey) => {
//     if (plan === SUBSCRIPTION_PLANS.PRO) {
//         if (!(moduleKey in PRO_ALLOWED)) return false
//         const proPages = PRO_ALLOWED[moduleKey]
//         return proPages === null || proPages.has(pageKey)
//     }

//     if (plan !== SUBSCRIPTION_PLANS.BASIC) return true

//     // Check explicit exclusions first
//     const excluded = BASIC_EXCLUDED[moduleKey]
//     if (excluded && excluded.has(pageKey)) return false

//     if (!(moduleKey in BASIC_ALLOWED)) return false

//     const allowed = BASIC_ALLOWED[moduleKey]
//     if (allowed === null) return true // whole module allowed

//     return allowed.has(pageKey)
// }

import { MODULES, PAGES } from 'src/utils/modulePermissions'

// Pages that are not part of modulePermissions.js
export const EXTRA_PAGES = {
    APPOINTMENT: ['SERVICE MANAGEMENT', 'Service Appointment Booking'],
    AUTOVERSE: ['AUTOVERSE', 'Autoverse Dashboard'],
}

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
 * Source: Gandhi_Pro_Module.xlsx -> ONLY what is listed there is allowed.
 * Anything not listed here is hidden in the sidebar AND in the
 * Create Role / Add User permission screens.
 */
export const PRO_ALLOWED = {
    [MODULES.DASHBOARD]: null,

    // MULTIPLE LOCATION - dealership, branches, godowns
    [MODULES.MASTERS]: new Set([
        PAGES.MASTERS.LOCATION,
        PAGES.MASTERS.GODOWNS_MASTER,
    ]),

    // STOCK MGMT - inward, transfer, stock availability dash, PO dashboard, statistic dashboard, IDT
    [MODULES.PURCHASE]: new Set([
        PAGES.PURCHASE.INWARD_STOCK,
        PAGES.PURCHASE.STOCK_TRANSFER,
        PAGES.PURCHASE.STOCK_AVAILABILITY_DASHBOARD,
        PAGES.PURCHASE.PURCHASE_ORDER_DASHBOARD,
        PAGES.PURCHASE.STOCK_DASHBOARD,
    ]),
    [MODULES.STOCK_MOVEMENT]: null, // IDT

    // QUOTATION - issue quotation, dashboard
    [MODULES.QUOTATION]: null,

    // SALES - booking form, delivery challan, customer invoice, helmet invoice
    [MODULES.SALES]: new Set([
        PAGES.SALES.NEW_BOOKING,
        PAGES.SALES.ALL_BOOKING,
        PAGES.SALES.DELIVERY_CHALLAN,
        PAGES.SALES.GST_INVOICE,
        PAGES.SALES.DUMMY_INVOICE, // Proforma Invoice (RTO / finance invoice)
        PAGES.SALES.HELMET_INVOICE,
        PAGES.SALES.DEAL_FORM, // RTO forms
        PAGES.SALES.UPLOAD_DEAL_FORM, // Delivery challan upload
    ]),

    // CUSTOMER LEDGER + EXCHANGE LEDGER - ledger view, outstanding dashboard,
    // debit notes, booking cancellation claims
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
    ]),

    // CUSTOMER DATABASE
    [MODULES.CUSTOMERS]: null,

    // CASH MODULE + FUND MANAGEMENT - cash book, receipts, vouchers,
    // contra vouchers, other receipts, receipt approval, day book
    [MODULES.FUND_MANAGEMENT]: new Set([
        PAGES.FUND_MANAGEMENT.CASH_VOUCHER,
        PAGES.FUND_MANAGEMENT.CONTRA_VOUCHER,
        PAGES.FUND_MANAGEMENT.CONTRA_APPROVAL,
        PAGES.FUND_MANAGEMENT.WORKSHOP_CASH_RECEIPT,
        PAGES.FUND_MANAGEMENT.ALL_CASH_RECEIPT,
        PAGES.FUND_MANAGEMENT.CASH_BOOK,
        PAGES.FUND_MANAGEMENT.DAY_BOOK,
    ]),

    // RTO & INSURANCE (tick only) - policy no updation, RTO process, dashboard, HSRP
    [MODULES.INSURANCE]: new Set([
        PAGES.INSURANCE.DASHBOARD,
        PAGES.INSURANCE.INSURANCE_DETAILS,
    ]),
    [MODULES.RTO]: new Set([
        PAGES.RTO.DASHBOARD,
        PAGES.RTO.RTO_INVOICE,
        PAGES.RTO.APPLICATION,
        PAGES.RTO.RTO_PAPER,
        PAGES.RTO.RTO_TAX,
        PAGES.RTO.HSRP_ORDERING,
        PAGES.RTO.HSRP_INSTALLATION,
        PAGES.RTO.RC_CONFIRMATION,
        PAGES.RTO.VAHAN_PORTAL,
    ]),

    // STOCK AUDIT - upload image, AI scan + manual approval, dashboard & reports
    [MODULES.STOCK_AUDIT]: null,

    // ACCESSORIES BILLING
    [MODULES.ACCESSORIES_BILLING]: null,

    // SUB DEALER MODULE
    [MODULES.SUBDEALER_MASTER]: new Set([
        PAGES.SUBDEALER_MASTER.SUBDEALER_LIST,
        PAGES.SUBDEALER_MASTER.SUBDEALER_COMMISSION,
        PAGES.SUBDEALER_MASTER.CALCULATE_COMMISSION,
    ]),
    [MODULES.SUBDEALER_BOOKING]: new Set([
        PAGES.SUBDEALER_BOOKING.NEW_BOOKING,
        PAGES.SUBDEALER_BOOKING.ALL_BOOKING,
        PAGES.SUBDEALER_BOOKING.DELIVERY_CHALLAN,
        PAGES.SUBDEALER_BOOKING.TAX_INVOICE,
        PAGES.SUBDEALER_BOOKING.SUBDEALER_INSURANCE_DOWNLOAD,
    ]),
    [MODULES.SUBDEALER_ACCOUNT]: null,
    [MODULES.SUBDEALER_REPORT]: null,

    // BUFFERS AND DEVIATIONS (no Roles / Users - "User Right Mgmt" is PROPLUS)
    [MODULES.USER_MANAGEMENT]: new Set([
        PAGES.BUFFER_REPORT.BUFFER_LIST,
        PAGES.MANAGER_DEVIATION.MANAGER_DEVIATION,
    ]),

    // PERFORMANCE & HR MANAGEMENT
    [MODULES.SALES_REPORT]: null,
    [MODULES.HR_MANAGEMENT]: null,

    // AUTOVERSE - service appointment booking, autoverse dashboard
    [EXTRA_PAGES.APPOINTMENT[0]]: new Set([
        EXTRA_PAGES.APPOINTMENT[1],
    ]),
    [EXTRA_PAGES.AUTOVERSE[0]]: null,

    // EXCHANGE LEDGER -> OTP INTEGRATION
    [MODULES.HEADER_FEATURES]: new Set([
        PAGES.HEADER_FEATURES.ACCELERATOR_OTP,
        PAGES.HEADER_FEATURES.TODAYS_OTP,
    ]),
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