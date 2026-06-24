# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: DealCapture\tradingPortalGasAucDeal.spec.ts >> Trading Portal - Gas Auction Deal - Smoke Test >> navigate to trading site and open Gas Auction deal
- Location: tests\DealCapture\tradingPortalGasAucDeal.spec.ts:4:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('gridcell', { name: 'AEMO_A0003B' })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('gridcell', { name: 'AEMO_A0003B' })

```

```yaml
- banner:
  - heading "Stanwell Trading Portal" [level=1]
- navigation:
  - link "Home":
    - /url: "#/"
  - list:
    - listitem:
      - link "Administration ":
        - /url: "#"
    - listitem:
      - link "Deal Capture ":
        - /url: "#"
    - listitem:
      - link "Retail Deal Capture ":
        - /url: "#"
    - listitem:
      - link "Environmentals ":
        - /url: "#"
    - listitem:
      - link "Wholesale Settlement ":
        - /url: "#"
    - listitem:
      - link "Market Modelling ":
        - /url: "#"
    - listitem:
      - link "Meter Data Management ":
        - /url: "#"
  - search:
    - textbox "Search"
- group:
  - text: From Auction Date
  - textbox "From Auction Date"
  - text:  To Auction Date
  - textbox "To Auction Date"
  - text:  Book
  - combobox "Book":
    - option "Select an item..." [selected]
    - option "Gas Product Hedge Book"
    - option "Gas Product Trading Book"
  - text: Status
  - combobox "Status":
    - option "Select an item..." [selected]
    - option "Cancelled"
    - option "RiskChecked"
    - option "ConfirmationPending"
    - option "Confirmed"
    - option "Settled"
    - option "Pending"
    - option "Entered"
  - checkbox "Show Cancelled Contracts"
  - text: Show Cancelled Contracts
  - button "Search"
  - button "Clear"
  - toolbar "grid toolbar":
    - text: "Filter:"
    - searchbox "Filter:"
  - grid:
    - rowgroup:
      - row "Deal Reference Auction Date Trader Name Gas Day Quantity Price Status Buy/Sell Counterparty Code Counterparty Book Auction Transaction ID Service Reference Facility Name Delivery Point Receipt Point":
        - columnheader
        - columnheader "Deal Reference"
        - columnheader "Auction Date"
        - columnheader "Trader Name"
        - columnheader "Gas Day"
        - columnheader "Quantity"
        - columnheader "Price"
        - columnheader "Status"
        - columnheader "Buy/Sell"
        - columnheader "Counterparty Code"
        - columnheader "Counterparty"
        - columnheader "Book"
        - columnheader "Auction Transaction ID"
        - columnheader "Service Reference"
        - columnheader "Facility Name"
        - columnheader "Delivery Point"
        - columnheader "Receipt Point"
    - rowgroup
    - rowgroup:
      - row:
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
        - gridcell
  - application "Page navigation, page NaN of NaN":
    - button "Go to the first page"
    - button "Go to the previous page"
    - button "Page 0": "0"
    - button "Go to the next page"
    - button "Go to the last page"
- separator "Index"
- group
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/fixtures';
  2  | 
  3  | test.describe('Trading Portal - Gas Auction Deal - Smoke Test', () => {
  4  |   test('navigate to trading site and open Gas Auction deal', async ({ tradingHome, gasAuction }) => {
  5  |     console.log('Navigate to the trading home page');
  6  |     await tradingHome.goto();
  7  | 
  8  |     console.log('Open Retail Deals menu then wait and click Gas Auction');
  9  |     await tradingHome.clickGasAuction();
  10 | 
  11 |     console.log('After clicking, check navigation to the Gas Auction route');
  12 |     await expect(tradingHome.page).toHaveURL(/.*\/#\/DealCapture\/GasAuctionDeal/, { timeout: 8000 });
> 13 |     await expect(gasAuction.dealGridItem).toBeVisible({ timeout: 10000 });
     |                                           ^ Error: expect(locator).toBeVisible() failed
  14 | 
  15 |     console.log('Gas Auction deal tile found, attempting to open via POM method');
  16 |     await gasAuction.openDeal();
  17 |     await expect(gasAuction.dealGridItem).toBeVisible({ timeout: 5000 });
  18 |     
  19 |   });
  20 | });
  21 | 
```