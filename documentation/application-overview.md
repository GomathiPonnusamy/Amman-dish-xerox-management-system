# Application Overview

## Amman Dish & Xerox Management System

## 1. Introduction

The Amman Dish & Xerox Management System is a lightweight business
management application designed to digitize and simplify the daily
operations of a small retail and service business.

The application is being developed to replace manual transaction
recording and fragmented financial tracking with a centralized digital
system.

It provides a structured approach to recording sales and service
transactions, managing customer payments, tracking money transfers,
monitoring account balances, recording expenses, and understanding
business performance.

The system uses Google Apps Script as its backend, Google Sheets as its
data storage layer, and HTML, CSS, and JavaScript for its user
interface.

The application is designed to be accessible through both mobile devices
and desktop browsers.

## 2. Business Context

Amman Dish & Xerox operates across different business activities,
including:

-   Xerox and printing services.
-   Dish-related services.
-   Money transfers.
-   Mobile and DTH recharges.
-   Electricity bill payments.
-   Product sales.
-   Other shop services.

These activities involve different transaction types, payment methods,
and financial flows.

For example:

-   A normal service transaction may involve a customer payment and an
    optional service expense.
-   A product sale may involve a selling price and product cost.
-   A money transfer involves money received from the customer and money
    sent to another recipient or provider.
-   A partially paid transaction may require the shop to collect the
    remaining amount later.

Because these activities have different financial requirements, the
application is designed to support multiple transaction workflows rather
than treating every transaction as an ordinary sale.

## 3. System Objectives

The primary objectives are:

1.  Centralize daily transaction records.
2.  Reduce manual calculations and data-entry errors.
3.  Support multiple services and products.
4.  Manage split payments across different accounts.
5.  Track customer outstanding balances.
6.  Track money received and money sent for commission services.
7.  Monitor cash and digital payment balances.
8.  Record expenses, purchases, refunds, and provider settlements.
9.  Provide business performance summaries and reports.
10. Introduce controlled access for owners and workers.

## 4. System Architecture

The application follows a simple three-layer architecture.

### 4.1 Presentation Layer -- Frontend

**Technologies:** HTML, CSS, JavaScript.

Responsibilities:

-   Display transaction forms and application screens.
-   Allow users to enter and review transaction information.
-   Perform immediate calculations and validation feedback.
-   Provide navigation between application modules.
-   Adapt the interface to mobile and desktop screens.

### 4.2 Application Layer -- Backend

**Technology:** Google Apps Script.

Responsibilities:

-   Receive requests from the frontend.
-   Validate transaction information.
-   Apply business rules and calculations.
-   Process transaction records.
-   Communicate with Google Sheets.
-   Support reporting and application operations.

### 4.3 Data Layer -- Database

**Technology:** Google Sheets.

Responsibilities:

-   Store transaction records.
-   Store payment information.
-   Maintain account and balance records.
-   Store expense and purchase information.
-   Maintain provider settlement information.
-   Support reporting and historical analysis.

## 5. Application Modules

The application is divided into the following functional modules.

### 5.1 Transaction Entry

The central module for recording daily business activities.

Key capabilities:

-   Select service or product categories.
-   Add multiple transaction items.
-   Enter transaction amounts.
-   Record payments using multiple accounts.
-   Calculate totals and balances automatically.
-   Support fully paid, partially paid, and pending transactions.
-   Review transaction details before saving.

### 5.2 Transaction History

Designed to provide access to previously recorded transactions.

Planned capabilities:

-   View transactions by date.
-   Search by category or customer.
-   View individual transaction details.
-   Identify transaction records and related entries.
-   Support owner-authorized editing and cancellation.
-   Maintain an audit trail.

### 5.3 Pending Customer Payments

Designed to monitor amounts that customers still owe the shop.

Planned capabilities:

-   Display pending customer balances.
-   Record partial collections.
-   Update remaining outstanding amounts.
-   Maintain collection history.
-   Identify older pending payments.

### 5.4 Money Transfer Management

Designed specifically for commission-based and pass-through
transactions.

It separates two financial activities:

-   **Money In:** Amount received from the customer.
-   **Money Out:** Amount sent to the provider or recipient.

Example:

  Description           Amount
  ------------------- --------
  Money In              ₹5,000
  Money Out             ₹4,900
  Transfer Pending          ₹0
  Commission Earned       ₹100

If only ₹3,000 has been sent, the remaining ₹2,000 is classified as
Transfer Pending.

Commission is finalized only after the full transfer has been completed.

### 5.5 Accounts and Cash Management

Designed to monitor the shop's cash and digital payment accounts.

The system supports these payment accounts:

-   Cash Register
-   Bank
-   PhonePe
-   Google Pay
-   Paytm
-   Other UPI Account

Planned capabilities include opening balances, closing balances, account
transfers, deposits, withdrawals, and expected-versus-actual balance
comparison.

### 5.6 Expenses, Purchases and Refunds

Designed to maintain records of business expenditure.

The module will distinguish between:

-   Service-related expenses.
-   General operating expenses.
-   Product purchases.
-   Customer refunds.

This separation will support more accurate financial reporting.

### 5.7 Provider Settlements

Designed to track payments due to service providers.

Planned capabilities include:

-   Provider-wise payable balances.
-   Partial and full settlements.
-   Payment account selection.
-   Pending settlement tracking.
-   Settlement history.

### 5.8 Dashboard and Reports

Designed to provide an overview of business performance.

Planned reporting areas include:

-   Daily transaction summaries.
-   Revenue and collection summaries.
-   Customer outstanding balances.
-   Transfer pending amounts.
-   Account-wise balances.
-   Expense analysis.
-   Commission reports.
-   Monthly business performance.

### 5.9 Worker Access Management

Designed to support controlled access for shop workers.

The intended design separates owner-level management functions from
worker-level operational functions.

The final implementation requires reliable authentication and
server-side authorization. The current worker interface is only a
preview and should not be considered a secure access-control system.

## 6. Transaction and Financial Data Flow

The application is designed to handle different financial flows
according to the type of transaction.

### Normal service transaction

Customer → Shop → Payment Account

### Product sale

Customer → Shop → Payment Account

Product cost is recorded separately for profitability analysis.

### Money transfer

Customer → Shop (Money In)

Shop → Provider or Recipient (Money Out)

Remaining amount → Transfer Pending

Completed transfer → Commission Finalized

### Partially paid transaction

Customer pays part of the transaction amount.

Remaining amount → Customer Outstanding

These distinctions are important because customer outstanding and
provider transfer pending represent different business obligations.

## 7. Data Management Approach

Google Sheets serves as the centralized data storage layer.

The application uses separate sheets for different operational records
rather than keeping all information in a single table.

The existing database includes:

-   Settings
-   Users
-   Service_Master
-   Payment_Accounts
-   Opening_Balance
-   Transactions
-   Payment_Collections
-   Account_Transfers
-   Closing_Balance
-   Expenses
-   Purchases
-   Daily_Summary
-   Monthly_Summary
-   Audit_Log
-   Dashboard_Data

Additional transaction-flow and item-detail storage is being introduced
as part of the transaction workflow enhancements.

This structure is intended to keep transaction records, payment records,
account movements, and business reporting logically organized.

## 8. User Interface Design

The application is designed around simplicity and accessibility.

Key design considerations:

-   Mobile-first and responsive layout.
-   Clear navigation.
-   Simple transaction-entry process.
-   Dynamic form elements.
-   Confirmation before saving.
-   Clear success and validation messages.
-   Separate owner and worker interface concepts.

The intention is to minimize the learning curve for users who may not
have prior experience with business management software.

## 9. Technology and Tools

  Technology                   Purpose
  ---------------------------- -----------------------------------
  HTML                         Application structure
  CSS                          Layout and responsive styling
  JavaScript                   Frontend logic and calculations
  Google Apps Script           Backend processing and automation
  Google Sheets                Data storage
  Google Apps Script Web App   Application deployment

## 10. Security and Data Protection

The application is intended to handle customer and business financial
information.

Security considerations include:

-   Restricting access to the live application.
-   Validating user inputs on the server.
-   Implementing owner and worker authorization.
-   Protecting owner-only financial information.
-   Maintaining transaction audit records.
-   Avoiding exposure of private business data.

Worker access must remain disabled until reliable identity verification
and server-side permission checks are implemented and tested.

## 11. Current Development Scope and Future Extensions

The application is being developed incrementally.

The core transaction-entry workflow and application navigation have been
implemented. Advanced transaction flows and the remaining management
modules are being developed in subsequent stages.

Future enhancements include:

-   Complete transaction lifecycle management.
-   Automated payment collection tracking.
-   Account reconciliation.
-   Expense and purchase analytics.
-   Provider settlement workflows.
-   Business dashboards.
-   Secure multi-user access.
-   Improved reporting and operational insights.

## 12. Expected Business Impact

The intended benefits of the system are:

-   Reduced manual recordkeeping.
-   Improved transaction accuracy.
-   Better visibility into customer outstanding amounts.
-   Clear separation of customer payments and provider transfers.
-   Improved monitoring of shop cash and digital accounts.
-   Better tracking of expenses and business costs.
-   More informed business decisions through reports and analytics.

## 13. Conclusion

The Amman Dish & Xerox Management System demonstrates how accessible
technologies can be used to solve practical business problems.

By combining structured transaction management, financial tracking, and
business reporting in one application, the project aims to make digital
operations more accessible to small businesses.

The broader objective is not simply to digitize transaction entry, but
to build a complete operational management solution that supports the
everyday financial and business activities of a small shop.

------------------------------------------------------------------------

*Project developed using Google Apps Script, Google Sheets, HTML, CSS,
and JavaScript.*

**Documentation note:** This overview describes the intended full
application. Some modules are implemented only as navigation
placeholders or are still under development. It should not be read as a
claim that every listed capability is already operational.
