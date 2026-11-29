# Phase 1 -- Transaction Entry System

**Project:** Amman Dish & Xerox Management System\
**Status:** Completed

## Objective

Build a reliable transaction-entry form so daily shop sales and service
transactions can be entered digitally and stored in Google Sheets.

## Features implemented

-   Transaction-entry form for shop service and product categories.
-   Add and remove category rows within one transaction.
-   Add and remove payment rows to support split payments.
-   Automatic calculation of line totals, transaction total, amount
    received, and balance due.
-   Fully Paid, Partially Paid, and Pending payment statuses.
-   Optional customer name and mobile number.
-   Custom **Others** category with a field for the service name.
-   Confirmation preview before saving, with an option to return and
    edit.
-   Success summary after saving, including date/time, category count,
    total, received amount, pending amount, and payment status.
-   Transaction records saved to the existing Google Sheets database.

## Validation and usability improvements

-   Fixed missing payment-edit handling.
-   Fixed duplicate HTML element IDs affecting displayed totals.
-   Checked automatic amount calculations.
-   Checked adding and removing category and payment rows.
-   Checked optional customer details.
-   Checked the three payment statuses and their storage.
-   Added confirmation and success messages.

## Testing completed

  Test                                   Result
  -------------------------------------- --------
  Add and remove category rows           Passed
  Add and remove payment rows            Passed
  Split payment across accounts          Passed
  Confirmation preview                   Passed
  Edit before saving                     Passed
  Leave customer name and mobile blank   Passed
  Save transaction to Google Sheets      Passed
  Fully Paid status                      Passed
  Partially Paid status                  Passed
  Pending status                         Passed
  Success summary and Done action        Passed

## Data handling notes

-   Transaction IDs and Group IDs remain in the database for
    traceability and future history/detail features.
-   These identifiers are not displayed in the normal success summary.
-   The existing database was already initialized; rerunning database
    setup was not part of Phase 1 testing.

## Technology

HTML, CSS, JavaScript, Google Apps Script, and Google Sheets.

## Outcome

Phase 1 delivered the core transaction-entry workflow. Transactions can
contain multiple categories and payment methods, can be reviewed before
saving, and are stored with the appropriate payment status.

## Scope boundary

Transaction history, pending-payment collection workflows, account
reconciliation, expense and purchase management, provider settlements,
dashboards, and secure worker authentication are later-phase features.

**Phase status: Completed.**
