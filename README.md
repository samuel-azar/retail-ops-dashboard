# Close the shift

Open [index.html](index.html) locally. This cash-only kiosk demo runs entirely in the browser with invented figures. Reloading resets it.

| Opening float | Sales | Expected | Counted |
| ---: | ---: | ---: | ---: |
| $50.00 | $161.00 | $211.00 | $210.00 |

Start with the pastry row. The kiosk opened with 32, sold 20 and discarded one. A count of ten leaves one missing. Change the count to **11** and counted cash to **211** to clear both discrepancies. Then try recording more sales than the opening stock to see the guardrail.

Cash is calculated in cents. This experiment excludes transfers, card settlements and returns. Run `node test.mjs` to check the calculations, reset and invalid stock handling using a simulated DOM.
