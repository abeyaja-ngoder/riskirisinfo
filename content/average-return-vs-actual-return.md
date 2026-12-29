---
id: average-return-vs-actual-return
category: coverage
title: Why an average return of zero can still lose you money
summary: The gap between the simple average and the compound return, and why big swings matter.
minutes: 3
updated: 2026-12-29
---
## A puzzle
An investment of $10,000 rises 50% in year one and falls 50% in year two. The simple average return is zero. Yet you have $7,500: the gain took you to $15,000, and the loss applied to that larger amount.
## Two different averages
The arithmetic average adds yearly returns and divides by the number of years. The geometric average, or compound annual growth rate, is the single steady rate that links your starting and ending values. Here it is about -13.4% a year.
## Bigger swings, bigger gap
Each row starts with $10,000 and has one gain followed by an equal percentage loss.
| Swing | Simple average | Value after two years |
| Up 10%, down 10% | 0% | $9,900 |
| Up 30%, down 30% | 0% | $9,100 |
| Up 50%, down 50% | 0% | $7,500 |
Reversing the order gives the same ending value when no money is added or withdrawn.
## Calculate your own
1. Write each yearly return as a multiplier: a 12% gain is 1.12 and an 8% loss is 0.92.
2. Multiply them together.
3. Raise the result to the power of one divided by the number of years.
4. Subtract one.
In a spreadsheet, with returns as decimals in A1 to A5, use =PRODUCT(1+A1:A5)^(1/5)-1. Some versions require Ctrl+Shift+Enter.
## Questions to ask about an advertised return
- Is it a simple average or a compound annual rate?
- Which start and end dates were chosen?
- Is it before or after fees and tax?
- How large were the worst falls along the way?
## What this does not mean
Lower volatility is not automatically better. A steady investment with a very low return can lag a more variable one over long periods, and may not keep up with inflation. Compare the likely return, the size of possible losses and when you need the money.
## Why the gap appears
Returns multiply; they do not add. A gain and a loss of the same percentage act on different balances. A rough rule is that the compound return is close to the simple average minus half the variance of returns. With a 6% simple average and 15% standard deviation, the estimate is about 4.9%. It is an approximation that works best for moderate swings.
## A five-year check
Take yearly returns of 15%, -10%, 20%, -5% and 10%. Their simple average is 6%. Multiplying 1.15, 0.90, 1.20, 0.95 and 1.10 gives about 1.298, so $10,000 ends near $12,978. The compound rate is about 5.4% a year. Had $10,000 grown at a steady 6%, it would have reached about $13,382.
## Use it in planning
When you project savings, use a compound rate and test a lower one. Entering a simple average into a compound growth calculator overstates the ending balance when returns vary. The longer the period, the larger that error can become in money terms.
## Official sources and further reading
- [SEC: guide to mutual funds, including fees and past performance](https://www.sec.gov/investor/pubs/sec-guide-to-mutual-funds.pdf)
## FAQ
Q: Does this apply if I add money every month?
A: Yes, but your personal result also depends on the timing of deposits, so it can differ from the fund's published rate.
Q: Is past compound return a forecast?
A: No. It describes one period only.
