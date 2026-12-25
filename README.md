# Margin Tracker

Mobile-friendly dashboard for `MarginCalculator.xlsx`: https://akadashboards.github.io/margin-tracker/

It finds the dated rows in the workbook, shows every value for the selected date (with changes from the previous date), lists all dates, and redraws the workbook’s own charts from their chart definitions. The workbook is read in your browser; this site never uploads or stores it.

## Viewing the latest data

- **Without setup:** tap **Open workbook** and pick `MarginCalculator.xlsx` from OneDrive in the Files picker. That opens its latest saved version.
- **With live OneDrive sync:** after the one-time setup below, the dashboard loads the workbook automatically when you open it and whenever you tap **Refresh**.

## Live OneDrive sync

OneDrive “anyone with the link” shares can’t be downloaded anonymously by web apps, so live sync uses Microsoft sign-in with read-only file access (`Files.Read`).

1. In the [Microsoft Entra admin center](https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationsListBlade), choose **App registrations → New registration**. If you’re asked to create a directory, a free Azure account provides one.
2. Name it `Margin Tracker`. For **Supported account types**, choose an option that includes **personal Microsoft accounts**.
3. Under **Redirect URI**, choose **Single-page application (SPA)** and enter:
   `https://akadashboards.github.io/margin-tracker/redirect.html`
4. Register it, then copy the **Application (client) ID** into `clientId` in [`config.js`](config.js) and commit.
5. Open the dashboard and tap **Connect OneDrive**.

`driveId` and `itemId` in `config.js` identify the workbook. They only work for an account signed in with access to the file. If the workbook is replaced with a new file, update both values from its Excel for the web URL (`driveId=` and `docId=`).

## Libraries

`vendor/` contains pinned, same-origin copies of [SheetJS](https://sheetjs.com/) 0.20.3 and [MSAL.js](https://github.com/AzureAD/microsoft-authentication-library-for-js) (`@azure/msal-browser` 5.32.0), with their licenses.

## Azure
Link to the Margin Tracker Enterprise App
[Margin Tracker - Microsoft Entra admin center](https://entra.microsoft.com/#view/Microsoft_AAD_RegisteredApps/ApplicationMenuBlade/~/Overview/appId/d013b578-dd85-418d-8e6c-d76477020cdf/objectId/fd300323-600e-400b-b350-9f32c6d7e22a/isMSAApp~/false/defaultBlade/Overview/appSignInAudience/AzureADMyOrg/servicePrincipalCreated~/true)