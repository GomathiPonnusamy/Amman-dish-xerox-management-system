# Amman Dish & Xerox Management System

A mobile-friendly business management application designed to simplify and digitize the daily operations of small retail and service businesses.

Built using **Google Apps Script, Google Sheets, HTML, CSS, and JavaScript**, this project aims to provide an affordable and practical solution for managing transactions, payments, expenses, cash flow, and business operations through a centralized application.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Project Objectives](#project-objectives)
4. [Key Features](#key-features)
5. [Application Modules](#application-modules)
6. [Technology Stack](#technology-stack)
7. [How the Application Works](#how-the-application-works)
8. [Project Architecture](#project-architecture)
9. [Project Structure](#project-structure)
10. [Security and Data Privacy](#security-and-data-privacy)
11. [Future Enhancements](#future-enhancements)
12. [Project Vision](#project-vision)

---

## Project Overview

Small businesses frequently manage their daily transactions, customer payments, expenses, and account balances using notebooks or separate spreadsheets. As business activities increase, maintaining accurate records and monitoring financial operations can become challenging.

The **Amman Dish & Xerox Management System** is designed to address these challenges by bringing essential shop-management activities into one digital platform.

The application is being developed around the practical requirements of a small business that handles multiple services, product sales, commission-based transactions, and different payment methods.

The goal is to create a simple, accessible, and mobile-friendly system that helps business owners maintain organized records and gain better visibility into their daily operations.

## Problem Statement

Traditional manual recordkeeping creates several operational challenges:

- Maintaining consistent records of daily transactions.
- Tracking payments received through multiple accounts.
- Managing partially paid and pending transactions.
- Identifying customer outstanding balances.
- Tracking money received and money transferred to service providers.
- Monitoring daily cash balances across payment accounts.
- Recording business expenses, purchases, and refunds.
- Understanding overall business performance.

This project aims to simplify these activities through a centralized digital management system.

## Project Objectives

- Digitize daily sales and service transaction entry.
- Reduce manual calculations and recording errors.
- Support multiple transaction categories and payment methods.
- Track customer collections and outstanding balances.
- Separate customer outstanding from provider transfer pending.
- Monitor cash and digital payment movements.
- Organize expenses, purchases, and provider settlements.
- Provide business insights through dashboards and reports.
- Build a responsive interface suitable for mobile and desktop usage.
- Develop an affordable solution using accessible Google technologies.

## Key Features

- Dynamic transaction entry with multiple categories.
- Split payments across multiple payment accounts.
- Automatic calculation of transaction totals and balances.
- Fully Paid, Partially Paid, and Pending payment statuses.
- Customer payment tracking.
- Money In and Money Out tracking for commission-based services.
- Transfer pending and commission calculation.
- Expense and purchase management.
- Daily opening and closing balance management.
- Provider settlement tracking.
- Owner dashboard and business reports.
- Separate owner and worker interfaces.
- Mobile-friendly application layout.

## Application Modules

### 1. Transaction Management

- Record sales and service transactions.
- Add or remove multiple transaction items.
- Support multiple payment methods.
- Automatically calculate transaction totals and payment balances.
- Review transaction details before saving.
- Store transaction records in Google Sheets.

### 2. Customer Payment Tracking

- Identify partially paid and pending transactions.
- Track customer outstanding balances.
- Record partial or full payment collections.
- Maintain collection history.

### 3. Money Transfer and Commission Management

- Record Money In received from customers.
- Record Money Out sent to providers or recipients.
- Support split payments across multiple accounts.
- Track amounts awaiting transfer.
- Separate transfer pending from customer outstanding.
- Calculate commission when the transfer is completed.

### 4. Accounts and Cash Management

- Maintain opening balances for payment accounts.
- Track account-wise collections and transfers.
- Record deposits and withdrawals.
- Maintain daily closing balances.
- Compare expected balances with actual balances.

### 5. Expenses, Purchases and Refunds

- Record transaction-related expenses.
- Track general shop expenses.
- Record product purchases and supplier details.
- Manage customer refunds.
- Maintain expense and purchase records separately.

### 6. Provider Settlements

- Track amounts payable to providers.
- Record partial and full settlements.
- Monitor pending provider payments.
- Maintain settlement history.

### 7. Dashboard and Reports

- Daily and monthly transaction summaries.
- Sales and collection analysis.
- Customer outstanding analysis.
- Transfer pending analysis.
- Expense and refund summaries.
- Account-wise cash flow.
- Commission and provider settlement reports.

### 8. Owner and Worker Management

- Dedicated owner navigation.
- Simplified worker-facing interface.
- Owner-controlled worker permissions.
- Role-based access to permitted application functions.

*Worker authentication and server-side authorization are part of the planned security implementation.*

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Google Apps Script |
| Database | Google Sheets |
| Application | Google Apps Script Web App |
| Responsive Design | CSS and JavaScript |

## How the Application Works

1. The user enters transaction details through the web application.
2. The application validates the entered information.
3. JavaScript performs the required calculations and updates the interface.
4. Google Apps Script processes the transaction on the server side.
5. Transaction records are stored in Google Sheets.
6. The stored data supports payment tracking, account management, and reporting.

## Project Architecture

The application follows a lightweight architecture using Google technologies.

```text
             User Interface
             HTML / CSS / JS
                    |
                    |
             Google Apps Script
              Backend Logic
                    |
                    |
               Google Sheets
                Data Storage
                    |
                    |
           Reports and Analytics
```

The frontend handles user interaction, Google Apps Script processes business logic and validations, and Google Sheets stores the application data.

## Project Structure

```text
amman-dish-xerox-management-system/
│
├── README.md
│
├── Phase-1/
│   ├── Code.gs
│   ├── Index.html
│   └── documentation/
│       └── Phase-1-Transaction-Entry-System.md
│
├── Phase-2/
│   ├── Code.gs
│   ├── Index.html
│   └── documentation/
│       └── Phase-2-Application-Layout-and-Navigation.md
│
├── Phase-3/
│   ├── Code.gs
│   ├── Index.html
│   └── documentation/
│
├── screenshots/
│
└── documentation/
    └── application-overview.md
```

*The repository structure is organized by development phase. Source code, screenshots, and documentation can be added as they become available.*

## Security and Data Privacy

Protecting business and customer information is an important consideration.

- Avoid publishing real customer details or financial records.
- Never commit passwords, access tokens, or private credentials.
- Use sample or anonymized data for demonstrations.
- Restrict access to the live application until authentication and server-side authorization are implemented and tested.
- Ensure workers can access only the functions permitted by the owner.

## Future Enhancements

The project is intended to evolve into a comprehensive small-business management solution with:

- Advanced transaction search and editing.
- Automated payment collection tracking.
- Account reconciliation and cash flow monitoring.
- Expense and purchase analytics.
- Provider settlement management.
- Business performance dashboards.
- Secure owner and worker access.
- Improved reporting and operational insights.

## Project Vision

The vision is to make digital business management accessible to small businesses that may not have the resources to invest in expensive software.

By combining practical business workflows with affordable Google technologies, this project demonstrates how software automation can simplify everyday operations, improve financial recordkeeping, and support better business decisions.

---

**Built with Google Apps Script, Google Sheets, HTML, CSS, and JavaScript.**
