function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone("Asia/Kolkata");

  const tables = {
    Settings: [
      ["Setting", "Value"],
      ["Shop_Name", "Amman Dish & Xerox"],
      ["Timezone", "Asia/Kolkata"],
      ["Currency", "INR"]
    ],
    Users: [
      ["Email", "Display_Name", "Role", "Status", "Created_At", "Updated_At"]
    ],
    Service_Master: [
      ["Service_ID", "Service_Name", "Service_Type", "Active", "Notes"]
    ],
    Payment_Accounts: [
      ["Account_ID", "Account_Name", "Account_Type", "Active"]
    ],
    Opening_Balance: [
      ["Opening_ID", "Business_Date", "Account_ID", "Account_Name",
       "Opening_Amount", "Entered_By", "Created_At", "Notes"]
    ],
    Transactions: [
      ["Transaction_ID", "Created_At", "Business_Date",
       "Worker_Email", "Worker_Name", "Service_ID", "Service_Name",
       "Quantity", "Customer_Amount", "Payment_Status",
       "Cash_Received", "Bank_Received", "PhonePe_Received",
       "GooglePay_Received", "Paytm_Received", "OtherUPI_Received",
       "Total_Received", "Outstanding_Amount",
       "Commission_Earned", "Provider_Amount", "Product_COGS",
       "Notes", "Record_Status", "Updated_At"]
    ],
    Payment_Collections: [
      ["Collection_ID", "Transaction_ID", "Created_At", "Business_Date",
       "Worker_Email", "Cash_Amount", "Bank_Amount", "PhonePe_Amount",
       "GooglePay_Amount", "Paytm_Amount", "OtherUPI_Amount",
       "Total_Collected", "Notes"]
    ],
    Account_Transfers: [
      ["Transfer_ID", "Created_At", "Business_Date", "Entered_By",
       "From_Account_ID", "From_Account_Name", "To_Account_ID",
       "To_Account_Name", "Amount", "Transfer_Fee",
       "Fee_Paid_From_Account", "Notes", "Status"]
    ],
    Closing_Balance: [
      ["Closing_ID", "Business_Date", "Account_ID", "Account_Name",
       "Expected_Amount", "Actual_Amount", "Difference",
       "Entered_By", "Created_At", "Notes"]
    ],
    Expenses: [
      ["Expense_ID", "Created_At", "Business_Date", "Category",
       "Description", "Amount", "Paid_From_Account_ID",
       "Paid_From_Account_Name", "Entered_By", "Notes"]
    ],
    Purchases: [
      ["Purchase_ID", "Created_At", "Business_Date", "Supplier",
       "Product_Name", "Quantity", "Unit_Cost", "Total_Cost",
       "Paid_From_Account_ID", "Paid_From_Account_Name",
       "Entered_By", "Notes"]
    ],
    Daily_Summary: [
      ["Business_Date", "Total_Transactions", "Total_Sales",
       "Total_Collections", "Total_Pending", "Total_Commission",
       "Total_Expenses", "Total_Purchases"]
    ],
    Monthly_Summary: [
      ["Month", "Total_Transactions", "Total_Sales",
       "Total_Collections", "Total_Pending", "Total_Commission",
       "Total_Expenses", "Total_Purchases"]
    ],
    Audit_Log: [
      ["Log_ID", "Timestamp", "User_Email", "Action",
       "Table_Name", "Record_ID", "Details"]
    ],
    Dashboard_Data: [
      ["Metric", "Value", "Period", "Last_Updated"]
    ]
  };

  const services = [
    ["S001", "Mobile Sales", "PRODUCT_SALE", true, ""],
    ["S002", "Mobile Service", "SERVICE", true, ""],
    ["S003", "Money Transfer", "COMMISSION_SERVICE", true, ""],
    ["S004", "Black and White Xerox", "SERVICE", true, ""],
    ["S005", "Colour Xerox", "SERVICE", true, ""],
    ["S006", "Passport Size Photo", "SERVICE", true, ""],
    ["S007", "Mobile Recharge (EC)", "COMMISSION_SERVICE", true, ""],
    ["S008", "Spiral Binding", "SERVICE", true, ""],
    ["S009", "Ice Cream", "PRODUCT_SALE", true, ""],
    ["S010", "DTH Sales", "PRODUCT_SALE", true, ""],
    ["S011", "DTH Service", "COMMISSION_SERVICE", true, ""],
    ["S012", "Aadhaar Card Service", "SERVICE", true, ""],
    ["S013", "PAN Card Service", "SERVICE", true, ""],
    ["S014", "Lamination", "SERVICE", true, ""],
    ["S015", "EB Bill Payment", "COMMISSION_SERVICE", true, ""],
    ["S016", "CCTV Camera Installation & Service", "SERVICE", true, ""],
    ["S017", "Patta / Chitta Services", "SERVICE", true, ""]
  ];

  const accounts = [
    ["A001", "Cash Register", "CASH", true],
    ["A002", "Bank", "BANK", true],
    ["A003", "PhonePe", "UPI", true],
    ["A004", "Google Pay", "UPI", true],
    ["A005", "Paytm", "UPI", true],
    ["A006", "Other UPI Account", "UPI", true]
  ];

  Object.entries(tables).forEach(([name, rows]) => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) sheet = ss.insertSheet(name);

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, rows.length, rows[0].length)
        .setValues(rows);
    }

    const lastColumn = sheet.getLastColumn();
    if (lastColumn > 0) {
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, lastColumn)
        .setBackground("#142B45")
        .setFontColor("#FFFFFF")
        .setFontWeight("bold")
        .setWrap(true);

      if (sheet.getLastRow() > 1 && !sheet.getFilter()) {
        sheet.getRange(1, 1, sheet.getLastRow(), lastColumn)
          .createFilter();
      }
    }
  });

  const serviceSheet = ss.getSheetByName("Service_Master");
  if (serviceSheet.getLastRow() === 1) {
    serviceSheet.getRange(2, 1, services.length, services[0].length)
      .setValues(services);
  }

  const accountSheet = ss.getSheetByName("Payment_Accounts");
  if (accountSheet.getLastRow() === 1) {
    accountSheet.getRange(2, 1, accounts.length, accounts[0].length)
      .setValues(accounts);
  }

  SpreadsheetApp.flush();
  SpreadsheetApp.getUi().alert("Database setup completed.");
}


function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("Amman Dish & Xerox")
    .addItem("Grant Worker Access", "addWorker")
    .addItem("Revoke Worker Access", "revokeWorker")
    .addToUi();
}


function addWorker() {
  const ui = SpreadsheetApp.getUi();
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("Users");

  const response = ui.prompt(
    "Grant Worker Access",
    "Enter the worker's Gmail address:",
    ui.ButtonSet.OK_CANCEL
  );

  if (response.getSelectedButton() !== ui.Button.OK) return;

  const email = response.getResponseText().trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    ui.alert("Please enter a valid email address.");
    return;
  }

  const data = sheet.getDataRange().getValues();
  const existing = data.findIndex((row, index) =>
    index > 0 && String(row[0]).trim().toLowerCase() === email
  );

  if (existing !== -1) {
    sheet.getRange(existing + 1, 4).setValue("ACTIVE");
    sheet.getRange(existing + 1, 6).setValue(new Date());
    ui.alert("Worker access is now ACTIVE.");
    return;
  }

  sheet.appendRow([
    email, "", "WORKER", "ACTIVE", new Date(), new Date()
  ]);

  ui.alert("Worker access granted.");
}


function revokeWorker() {
  const ui = SpreadsheetApp.getUi();
  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("Users");

  const response = ui.prompt(
    "Revoke Worker Access",
    "Enter the worker's Gmail address:",
    ui.ButtonSet.OK_CANCEL
  );

  if (response.getSelectedButton() !== ui.Button.OK) return;

  const email = response.getResponseText().trim().toLowerCase();
  const data = sheet.getDataRange().getValues();

  for (let i = 1; i < data.length; i++) {
    if (
      String(data[i][0]).trim().toLowerCase() === email &&
      String(data[i][2]).trim().toUpperCase() === "WORKER"
    ) {
      sheet.getRange(i + 1, 4).setValue("REVOKED");
      sheet.getRange(i + 1, 6).setValue(new Date());
      ui.alert("Worker access has been revoked.");
      return;
    }
  }

  ui.alert("Worker not found.");
}


function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index")
    .setTitle("Amman Dish & Xerox")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function saveTransaction(payload) {
  if (!payload || !Array.isArray(payload.items) || !payload.items.length) {
    throw new Error("Please add at least one category.");
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const transactionSheet = ss.getSheetByName("Transactions");
    const serviceSheet = ss.getSheetByName("Service_Master");
    const accountSheet = ss.getSheetByName("Payment_Accounts");

    if (!transactionSheet || !serviceSheet || !accountSheet) {
      throw new Error("A required database sheet is missing.");
    }

    // Ensure all required columns exist without changing existing data.
    let headers = transactionSheet
      .getRange(1, 1, 1, transactionSheet.getLastColumn())
      .getValues()[0];

    const requiredColumns = [
      "Group_ID",
      "Group_Total",
      "Line_Number",
      "Customer_Name",
      "Customer_Mobile"
    ];

    requiredColumns.forEach(header => {
      if (!headers.includes(header)) {
        headers.push(header);
        transactionSheet.getRange(1, headers.length).setValue(header);
      }
    });

    const customerName = String(payload.customerName || "").trim();
    const customerMobile = String(payload.customerMobile || "").trim();

    if (customerMobile && !/^[0-9+\-\s()]{7,20}$/.test(customerMobile)) {
      throw new Error("Please enter a valid mobile number or leave it blank.");
    }

    const services = serviceSheet.getDataRange().getValues();

    const items = payload.items.map(item => {
      const serviceName = String(item.serviceName || "").trim();
      const customServiceName = String(item.customServiceName || "").trim();
      const amount = Number(item.amount);

      if (!serviceName || !Number.isFinite(amount) || amount <= 0) {
        throw new Error("Every category needs a name and a valid amount.");
      }

      if (serviceName === "Others" && !customServiceName) {
        throw new Error("Please enter the custom service name for Others.");
      }

      const lookupName = serviceName === "Others"
        ? "Others"
        : serviceName;

      const service = services.slice(1).find(row =>
        String(row[1]).trim() === lookupName &&
        (row[3] === true || String(row[3]).toUpperCase() === "TRUE")
      );

      if (!service) {
        throw new Error("Category not found or inactive: " + lookupName);
      }

      return {
        serviceId: service[0],
        serviceName: serviceName === "Others"
          ? customServiceName
          : serviceName,
        amount: Math.round(amount * 100) / 100
      };
    });

    const total = Math.round(
      items.reduce((sum, item) => sum + item.amount, 0) * 100
    ) / 100;

    const accountData = accountSheet.getDataRange().getValues();
    const activeAccounts = {};

    accountData.slice(1).forEach(row => {
      if (row[3] === true || String(row[3]).toUpperCase() === "TRUE") {
        activeAccounts[String(row[1]).trim()] = true;
      }
    });

    const accountColumns = {
      "Cash Register": "Cash_Received",
      "Bank": "Bank_Received",
      "PhonePe": "PhonePe_Received",
      "Google Pay": "GooglePay_Received",
      "Paytm": "Paytm_Received",
      "Other UPI Account": "OtherUPI_Received"
    };

    const amounts = {
      Cash_Received: 0,
      Bank_Received: 0,
      PhonePe_Received: 0,
      GooglePay_Received: 0,
      Paytm_Received: 0,
      OtherUPI_Received: 0
    };

    let received = 0;
    const payments = Array.isArray(payload.payments) ? payload.payments : [];

    payments.forEach(payment => {
      const method = String(payment.method || "").trim();
      const amount = Number(payment.amount);

      if (!accountColumns[method] || !activeAccounts[method]) {
        throw new Error("Invalid or inactive payment account: " + method);
      }

      if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error("Payment amounts must be greater than zero.");
      }

      amounts[accountColumns[method]] += amount;
      received += amount;
    });

    received = Math.round(received * 100) / 100;

    if (received > total + 0.009) {
      throw new Error("Received amount cannot exceed the total amount.");
    }

    let status = "UNPAID";

    if (Math.abs(received - total) <= 0.009) {
      status = "FULLY_PAID";
    } else if (received > 0) {
      status = "PARTIALLY_PAID";
    }

    const now = new Date();
    const dateString = Utilities.formatDate(
      now, "Asia/Kolkata", "yyyy-MM-dd"
    );
    const businessDate = new Date(dateString + "T00:00:00");

    const groupId = "GRP-" + Utilities.getUuid().toUpperCase();
    const email = Session.getActiveUser().getEmail() || "OWNER_ONLY_TEST";

    const transactionIds = [];
    const rows = items.map((item, index) => {
      const transactionId = "TXN-" + Utilities.getUuid().toUpperCase();
      transactionIds.push(transactionId);
      const firstLine = index === 0;

      const record = {
        Transaction_ID: transactionId,
        Created_At: now,
        Business_Date: businessDate,
        Worker_Email: email,
        Worker_Name: "Owner",
        Service_ID: item.serviceId,
        Service_Name: item.serviceName,
        Quantity: "",
        Customer_Amount: item.amount,
        Payment_Status: status,

        // Record group-level payments only once.
        Cash_Received: firstLine ? amounts.Cash_Received : 0,
        Bank_Received: firstLine ? amounts.Bank_Received : 0,
        PhonePe_Received: firstLine ? amounts.PhonePe_Received : 0,
        GooglePay_Received: firstLine ? amounts.GooglePay_Received : 0,
        Paytm_Received: firstLine ? amounts.Paytm_Received : 0,
        OtherUPI_Received: firstLine ? amounts.OtherUPI_Received : 0,
        Total_Received: firstLine ? received : 0,

        Outstanding_Amount: firstLine
          ? Math.round((total - received) * 100) / 100
          : 0,

        Commission_Earned: 0,
        Provider_Amount: 0,
        Product_COGS: 0,
        Notes: firstLine ? String(payload.description || "").trim() : "",
        Record_Status: "ACTIVE",
        Updated_At: now,

        Group_ID: groupId,
        Group_Total: firstLine ? total : 0,
        Line_Number: index + 1,

        // Same customer details on every category row.
        Customer_Name: customerName,
        Customer_Mobile: customerMobile
      };

      return headers.map(header =>
        Object.prototype.hasOwnProperty.call(record, header)
          ? record[header]
          : ""
      );
    });

    transactionSheet
      .getRange(
        transactionSheet.getLastRow() + 1,
        1,
        rows.length,
        headers.length
      )
      .setValues(rows);

    const audit = ss.getSheetByName("Audit_Log");

    if (audit) {
      audit.appendRow([
        "LOG-" + Utilities.getUuid().toUpperCase(),
        now,
        email,
        "CREATE",
        "Transactions",
        groupId,
        items.length + " category rows saved. Total: " + total
      ]);
    }

    return {
      success: true,
      groupId: groupId,
      transactionIds: transactionIds,
      itemCount: items.length,
      total: total,
      paymentStatus: status,
      received: received,
      pending: Math.round((total - received) * 100) / 100
    };

  } finally {
    lock.releaseLock();
  }
}
