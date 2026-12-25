// Live OneDrive sync settings. See README.md for the one-time setup.
// Leave clientId empty to use only "Open workbook" (Files app / OneDrive picker).
window.MARGIN_TRACKER_CONFIG = {
  // Application (client) ID from your Microsoft Entra app registration.
  clientId: 'd013b578-dd85-418d-8e6c-d76477020cdf',
  // OneDrive location of MarginCalculator.xlsx (from its Excel for the web URL).
  driveId: 'E94C8061BDD9BBD1',
  itemId: 'E94C8061BDD9BBD1!sf4c650ed26174ce5a71da669e549d9da',
  // Values shown in "Portfolio by date", in this order (labels as they appear in the workbook).
  // Only these are shown; remove the list to show every column of the dated table.
  // Use { label: 'Workbook label', name: 'Shown as' } to display a shorter name.
  fields: [
    'Gross Account Value',
    'Net Account Value',
    'Margin Balance',
    'Margin Equity %',
    'Max Available for Withdrawal',
    { label: 'Marginable Securities Purchasing Power', name: 'Purchasing Power' }
  ]
};
