# Phase 2 – Application Layout and Navigation

## Project

**Application:** Amman Dish & Xerox Management System  
**Phase:** 2 – Application Layout and Navigation  
**Status:** Completed  
**Testing status:** All Phase 2 tests completed successfully, as confirmed by the project owner.

---

## 1. Phase Overview

Phase 2 builds the application layout and navigation structure on top of the transaction-entry functionality completed in Phase 1.

The objective is to provide a consistent, mobile-friendly interface and establish the navigation structure for the application's future modules. The existing transaction-entry form remains available as the primary working screen.

## 2. Objectives

- Create a clear application layout for the shop management system.
- Make the interface usable on desktop and mobile screens.
- Add an owner navigation menu for the planned application modules.
- Add a worker-interface preview with separate navigation tabs.
- Keep the transaction-entry form in place while introducing the new layout.
- Establish placeholders for modules planned for later phases.

## 3. Application Layout

The interface uses a header, a central content area, and card-based sections.

### Header

The header displays:
- Shop name: **Amman Dish & Xerox**
- Application label: **Shop Management System**
- Page subtitle: **Sales & Service Entry**
- Hamburger menu for owner navigation

### Main Content

The main content area contains the transaction details and payment details forms. The layout uses cards, clear section headings, and consistent spacing.

## 4. Owner Navigation Menu

The hamburger menu provides access to eight application sections:

| No. | Section | Phase / availability |
|---|---|---|
| 1 | New Transaction | Existing transaction-entry screen |
| 2 | Transaction History | Planned for Phase 4 |
| 3 | Pending Payments | Planned for Phase 5 |
| 4 | Accounts & Balances | Planned for Phase 6 |
| 5 | Expenses & Purchases | Planned for Phase 7 |
| 6 | Provider Settlements | Planned for Phase 8 |
| 7 | Dashboard & Reports | Planned for Phase 9 |
| 8 | Worker Access Management | Planned for Phase 10 |

The navigation menu changes the visible section within the page. Future modules are currently placeholders; their business functionality is planned for their respective phases.

## 5. Worker Interface Preview

A separate worker-interface preview establishes the intended worker navigation layout.

The preview contains two tabs:
- **New Transaction** – displays the transaction-entry form.
- **Pending Payments** – displays a placeholder screen.

The worker pending-payments preview includes a cash-register-balance display marked **Not available yet**, along with explanatory placeholder text for the future pending-payments functionality.

The preview is controlled in the front-end code by the `UI_PREVIEW_ROLE` setting. The supplied code currently sets this value to `owner`.

**Important:** This is an interface preview only. It is not authentication or secure worker access control. Worker access must not be treated as enabled until the authentication and server-side authorization work planned for Phase 10 is implemented and tested.

## 6. Mobile-Friendly Design

The interface includes responsive styling for smaller screens.

Key layout considerations include:
- A minimum page width of 320 pixels.
- Flexible content width.
- Responsive header and card spacing.
- Adjusted form-row widths on narrow screens.
- Inputs and select controls configured to fit their containers.
- A compact layout for screens up to 480 pixels wide.

The design uses the Inter font, a navy header, light page background, white content cards, and teal action elements.

## 7. Navigation Behaviour

The navigation functions are implemented on the client side.

- The hamburger button opens and closes the owner menu.
- The selected owner section is displayed while the other owner sections are hidden.
- The active navigation item is visually highlighted.
- The menu closes after a section is selected.
- The page scrolls to the top when changing owner sections.
- Worker tabs switch between the transaction form and the worker pending-payments preview.

The navigation hides and shows existing page elements rather than rebuilding the transaction form. This structure is intended to preserve form entries while moving between owner sections.

## 8. Existing Transaction Functionality Retained

Phase 2 retains the transaction-entry functionality from Phase 1, including:
- Multiple category rows.
- Multiple payment rows.
- Payment splitting across available payment accounts.
- Automatic total, received amount, pending amount, and payment-status calculations.
- Optional customer name and mobile number.
- Optional description.
- Custom service name when **Others** is selected.
- Overpayment warning and prevention of saving an overpaid transaction.
- Transaction confirmation preview.
- Edit-before-save option.
- Success confirmation after saving.
- Saving transaction records to the connected Google Sheet through Google Apps Script.

Phase 2 focuses on the application layout and navigation; it does not make the future owner-menu placeholder modules operational.

## 9. Technology Used

| Technology | Purpose |
|---|---|
| Google Apps Script | Server-side application logic and web-app delivery |
| Google Sheets | Application data storage |
| HTML | Page structure |
| CSS | Layout, styling, and responsive design |
| JavaScript | Form behaviour, calculations, and navigation |
| Google Apps Script HTML Service | Connects the HTML interface with Apps Script functions |

The HTML page is served by the `doGet()` function in `Code.gs`.

## 10. Testing and Completion

The project owner has confirmed that all Phase 2 tests have been completed successfully.

The Phase 2 test scope covers the implemented layout and navigation, including:
- Owner hamburger-menu interaction.
- Navigation between the available owner sections and placeholders.
- Active-menu-item indication.
- Worker tab preview behaviour.
- Responsive layout on mobile-sized screens.
- Continued availability of the transaction-entry form.
- Retention of the Phase 1 transaction-entry workflow.

**Completion status:** Phase 2 is marked as completed based on the project owner's testing confirmation.

## 11. Scope Boundaries and Next Phases

The following sections are navigation placeholders in this phase and are not yet complete business modules:

- Transaction History – Phase 4
- Pending Payments – Phase 5
- Accounts & Balances – Phase 6
- Expenses & Purchases – Phase 7
- Provider Settlements – Phase 8
- Dashboard & Reports – Phase 9
- Secure Worker Access Management – Phase 10

The worker interface in this phase is only a visual preview. The application should remain restricted to the owner until secure access control is implemented and verified.

## 12. Phase 2 Deliverables

- Updated `Index.html` with the application layout and responsive styling.
- Updated `Code.gs` supporting the web application and existing transaction functionality.
- Owner navigation menu with eight sections.
- Worker navigation preview with two tabs.
- Placeholder screens for future modules.
- This Phase 2 documentation file.

## 13. Conclusion

Phase 2 establishes the overall layout and navigation foundation for the Amman Dish & Xerox Management System. It retains the working transaction-entry flow, introduces owner navigation, provides a worker-interface preview, and prepares the application structure for the upcoming functional modules.

**Phase 2 – Application Layout and Navigation: Completed.**
