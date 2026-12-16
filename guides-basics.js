// Basics guides. Generated from content/*.md by scripts/build_guides.py. Edit the .md files, then rebuild.

export const BASICS_GUIDES = [
  {
    "id": "basics-embedded-vs-aggregate-deductible",
    "title": "Embedded vs. aggregate deductibles: how family health plans really count your costs",
    "summary": "Two family plans can list the same $6,000 deductible and still cost you thousands of dollars apart. Learn how each design works, with worked examples and the 2026 and 2027 federal limits.",
    "category": "basics",
    "minutes": 11,
    "updated": "2026-12-16",
    "sections": [
      {
        "heading": "Why one number hides two very different plans",
        "blocks": [
          {
            "type": "p",
            "text": "When you compare family health plans, the deductible looks like a single figure. It is not. A plan that lists a $6,000 family deductible can behave in two different ways depending on how it counts spending across family members, and the difference can cost you thousands of dollars in a year when one person gets seriously sick."
          },
          {
            "type": "p",
            "text": "This guide explains the two designs, shows the math side by side, and covers the federal rules that cap what any one person can be made to pay."
          }
        ],
        "paragraphs": [
          "When you compare family health plans, the deductible looks like a single figure. It is not. A plan that lists a $6,000 family deductible can behave in two different ways depending on how it counts spending across family members, and the difference can cost you thousands of dollars in a year when one person gets seriously sick.",
          "This guide explains the two designs, shows the math side by side, and covers the federal rules that cap what any one person can be made to pay."
        ]
      },
      {
        "heading": "The two designs",
        "blocks": [
          {
            "type": "p",
            "text": "An aggregate (also called non-embedded) deductible treats the family as one pool. Nobody gets help paying for non-preventive care until the family has spent the full family deductible combined. If the family deductible is $6,000, one person's $5,000 surgery is still entirely on you, because the pool is not full."
          },
          {
            "type": "p",
            "text": "An embedded deductible has two layers inside the plan: a smaller individual deductible for each person, and the larger family deductible. Each person's costs count toward their own individual deductible. Once someone reaches it, the plan starts sharing that person's costs even if the family total has not reached the family deductible. The family deductible is met when combined spending reaches it, and then the plan shares costs for everyone."
          },
          {
            "type": "p",
            "text": "A typical embedded plan reads \"$3,000 individual / $6,000 family.\" A typical aggregate plan reads \"$6,000 family,\" often with the individual figure shown as the same amount. Many marketplace and employer plans use embedded designs, but this varies by insurer and plan, so never assume."
          }
        ],
        "paragraphs": [
          "An aggregate (also called non-embedded) deductible treats the family as one pool. Nobody gets help paying for non-preventive care until the family has spent the full family deductible combined. If the family deductible is $6,000, one person's $5,000 surgery is still entirely on you, because the pool is not full.",
          "An embedded deductible has two layers inside the plan: a smaller individual deductible for each person, and the larger family deductible. Each person's costs count toward their own individual deductible. Once someone reaches it, the plan starts sharing that person's costs even if the family total has not reached the family deductible. The family deductible is met when combined spending reaches it, and then the plan shares costs for everyone.",
          "A typical embedded plan reads \"$3,000 individual / $6,000 family.\" A typical aggregate plan reads \"$6,000 family,\" often with the individual figure shown as the same amount. Many marketplace and employer plans use embedded designs, but this varies by insurer and plan, so never assume."
        ]
      },
      {
        "heading": "Worked example: one person has a big year",
        "blocks": [
          {
            "type": "p",
            "text": "Take a family of four on a plan with 20% coinsurance after the deductible. One child needs surgery with a plan-approved (allowed) cost of $9,000. Nobody else uses care beyond preventive visits."
          },
          {
            "type": "table",
            "head": [
              "What happens",
              "Embedded ($3,000 individual / $6,000 family)",
              "Aggregate ($6,000 family)"
            ],
            "rows": [
              [
                "Child pays toward the deductible",
                "$3,000",
                "$6,000"
              ],
              [
                "Allowed cost remaining",
                "$6,000",
                "$3,000"
              ],
              [
                "Child pays 20% coinsurance",
                "$1,200",
                "$600"
              ],
              [
                "Total you pay",
                "$4,200",
                "$6,600"
              ]
            ]
          },
          {
            "type": "p",
            "text": "The embedded plan saves $2,400, even though both plans advertise a $6,000 family deductible. The result flips only if costs are spread evenly. If all four members spend $1,500 each, both designs reach the family deductible at the same moment and the outcome is identical."
          },
          {
            "type": "note",
            "text": "Takeaway: embedded designs protect you when one person drives the spending. Aggregate designs cost the same only when spending is spread across the family."
          }
        ],
        "paragraphs": [
          "Take a family of four on a plan with 20% coinsurance after the deductible. One child needs surgery with a plan-approved (allowed) cost of $9,000. Nobody else uses care beyond preventive visits.",
          "The embedded plan saves $2,400, even though both plans advertise a $6,000 family deductible. The result flips only if costs are spread evenly. If all four members spend $1,500 each, both designs reach the family deductible at the same moment and the outcome is identical."
        ]
      },
      {
        "heading": "The out-of-pocket maximum and the federal limit",
        "blocks": [
          {
            "type": "p",
            "text": "The same logic applies to the out-of-pocket maximum, the yearly cap on what you pay for covered in-network care. Federal law adds an important protection. For non-grandfathered plans, the ACA's self-only out-of-pocket limit applies to each individual within family coverage, so no single person can be required to pay more than the individual cap even if the family cap has not been reached."
          },
          {
            "type": "table",
            "head": [
              "Plan year",
              "Self-only limit",
              "Family limit"
            ],
            "rows": [
              [
                "2026",
                "$10,600",
                "$21,200"
              ],
              [
                "2027",
                "$12,000",
                "$24,000"
              ]
            ]
          },
          {
            "type": "p",
            "text": "The 2027 self-only increase of $1,400 is the largest annual jump in more than a decade, so re-check your plan's maximum each year."
          },
          {
            "type": "p",
            "text": "In practice, suppose your 2027 family plan lists a $24,000 family maximum. If one member has a $200,000 hospital stay, that person cannot be required to pay $24,000. Their personal exposure for in-network essential health benefits is capped at $12,000. The family maximum only comes into play when several people have large costs in the same year."
          },
          {
            "type": "p",
            "text": "This protection covers non-grandfathered plans and in-network essential health benefits. Grandfathered plans and some other arrangements follow different rules, so confirm in your plan documents."
          }
        ],
        "paragraphs": [
          "The same logic applies to the out-of-pocket maximum, the yearly cap on what you pay for covered in-network care. Federal law adds an important protection. For non-grandfathered plans, the ACA's self-only out-of-pocket limit applies to each individual within family coverage, so no single person can be required to pay more than the individual cap even if the family cap has not been reached.",
          "The 2027 self-only increase of $1,400 is the largest annual jump in more than a decade, so re-check your plan's maximum each year.",
          "In practice, suppose your 2027 family plan lists a $24,000 family maximum. If one member has a $200,000 hospital stay, that person cannot be required to pay $24,000. Their personal exposure for in-network essential health benefits is capped at $12,000. The family maximum only comes into play when several people have large costs in the same year.",
          "This protection covers non-grandfathered plans and in-network essential health benefits. Grandfathered plans and some other arrangements follow different rules, so confirm in your plan documents."
        ]
      },
      {
        "heading": "The HSA twist",
        "blocks": [
          {
            "type": "p",
            "text": "If you are considering a high-deductible health plan (HDHP) with a Health Savings Account, IRS rules apply on top of the ACA's. The 2027 thresholds are:"
          },
          {
            "type": "table",
            "head": [
              "2027 HDHP rules",
              "Self-only",
              "Family"
            ],
            "rows": [
              [
                "Minimum deductible",
                "$1,750",
                "$3,500"
              ],
              [
                "Maximum out-of-pocket",
                "$8,700",
                "$17,400"
              ],
              [
                "HSA contribution limit",
                "$4,500",
                "$9,000"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Two points trip people up. First, an embedded deductible inside a family HDHP generally cannot be set lower than the family minimum. With a $3,500 family minimum, a member's embedded deductible cannot be $1,750. A family on an HDHP can therefore pay much more before help starts when one person is sick, compared with a traditional embedded plan."
          },
          {
            "type": "p",
            "text": "Second, the plan must satisfy both sets of limits. The ACA caps what any individual can be made to pay, the IRS caps total exposure for HSA eligibility, and whichever is stricter governs."
          },
          {
            "type": "p",
            "text": "If a family member has a chronic condition or a planned procedure, an HDHP's tax savings can be outweighed by its deductible structure. Model your worst-case year, not only your expected year."
          }
        ],
        "paragraphs": [
          "If you are considering a high-deductible health plan (HDHP) with a Health Savings Account, IRS rules apply on top of the ACA's. The 2027 thresholds are:",
          "Two points trip people up. First, an embedded deductible inside a family HDHP generally cannot be set lower than the family minimum. With a $3,500 family minimum, a member's embedded deductible cannot be $1,750. A family on an HDHP can therefore pay much more before help starts when one person is sick, compared with a traditional embedded plan.",
          "Second, the plan must satisfy both sets of limits. The ACA caps what any individual can be made to pay, the IRS caps total exposure for HSA eligibility, and whichever is stricter governs.",
          "If a family member has a chronic condition or a planned procedure, an HDHP's tax savings can be outweighed by its deductible structure. Model your worst-case year, not only your expected year."
        ]
      },
      {
        "heading": "What does not count toward your deductible or maximum",
        "blocks": [
          {
            "type": "p",
            "text": "Even a well-designed plan can leave you paying more than the limits suggest, because some costs never reach the counters."
          },
          {
            "type": "ul",
            "items": [
              "Premiums never count toward the deductible or the out-of-pocket maximum.",
              "Out-of-network care is often tracked separately, with a higher deductible and sometimes no maximum. Balance bills from out-of-network providers usually do not count either.",
              "Services your plan does not cover do not count.",
              "Penalties for skipping required steps, such as a reduction for missing prior authorization, may not count.",
              "Some plans use \"copay accumulator\" programs so that drug-manufacturer coupons do not count toward your totals. Rules vary by plan and state, so ask your insurer directly if you rely on a specialty drug."
            ]
          }
        ],
        "paragraphs": [
          "Even a well-designed plan can leave you paying more than the limits suggest, because some costs never reach the counters."
        ]
      },
      {
        "heading": "When your family or plan changes",
        "blocks": [
          {
            "type": "p",
            "text": "Adding a newborn or spouse mid-year under the same plan generally brings the new member into the existing family accumulators. Ask whether the new member starts their own individual deductible from zero."
          },
          {
            "type": "p",
            "text": "Switching plans mid-year resets your deductible and out-of-pocket maximum to zero. Insurers do not normally credit what you paid under the old plan, though some employers negotiate a carryover when they change carriers."
          },
          {
            "type": "p",
            "text": "In an embedded plan, once one person reaches their individual out-of-pocket maximum, that person's covered in-network care is paid at 100% for the rest of the year while everyone else's accumulators keep running separately."
          }
        ],
        "paragraphs": [
          "Adding a newborn or spouse mid-year under the same plan generally brings the new member into the existing family accumulators. Ask whether the new member starts their own individual deductible from zero.",
          "Switching plans mid-year resets your deductible and out-of-pocket maximum to zero. Insurers do not normally credit what you paid under the old plan, though some employers negotiate a carryover when they change carriers.",
          "In an embedded plan, once one person reaches their individual out-of-pocket maximum, that person's covered in-network care is paid at 100% for the rest of the year while everyone else's accumulators keep running separately."
        ]
      },
      {
        "heading": "How to find out which design your plan uses",
        "blocks": [
          {
            "type": "p",
            "text": "The Summary of Benefits and Coverage lists \"Individual / Family\" deductibles but does not always say whether the plan is embedded. To be sure, read the certificate or evidence of coverage and search for \"embedded,\" \"non-embedded,\" \"aggregate,\" or \"individual deductible within a family.\""
          },
          {
            "type": "p",
            "text": "Then call member services and ask three questions. Does one person's spending stop at the individual deductible within a family plan? Is the individual out-of-pocket limit embedded within the family limit? Do manufacturer coupons count toward my deductible? Get the answer in writing, or note the representative's name, the date and a reference number."
          }
        ],
        "paragraphs": [
          "The Summary of Benefits and Coverage lists \"Individual / Family\" deductibles but does not always say whether the plan is embedded. To be sure, read the certificate or evidence of coverage and search for \"embedded,\" \"non-embedded,\" \"aggregate,\" or \"individual deductible within a family.\"",
          "Then call member services and ask three questions. Does one person's spending stop at the individual deductible within a family plan? Is the individual out-of-pocket limit embedded within the family limit? Do manufacturer coupons count toward my deductible? Get the answer in writing, or note the representative's name, the date and a reference number."
        ]
      },
      {
        "heading": "A simple decision framework",
        "blocks": [
          {
            "type": "table",
            "head": [
              "Your situation",
              "What to prioritize"
            ],
            "rows": [
              [
                "One member has a chronic condition or planned surgery",
                "An embedded plan with a low individual deductible and a low individual out-of-pocket maximum"
              ],
              [
                "Everyone is generally healthy",
                "Premium and preventive coverage matter most; deductible design matters less"
              ],
              [
                "Several people expected to use care heavily",
                "Compare the family out-of-pocket maximum, since the family cap will come into play"
              ],
              [
                "Considering an HDHP and HSA",
                "Model your worst-case year and check how far the individual deductible sits below the family one"
              ]
            ]
          },
          {
            "type": "p",
            "text": "Compare plans by adding annual premiums to your realistic out-of-pocket costs in both a typical year and a worst-case year, then choose the plan you can afford to live with in both."
          }
        ],
        "paragraphs": [
          "Compare plans by adding annual premiums to your realistic out-of-pocket costs in both a typical year and a worst-case year, then choose the plan you can afford to live with in both."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is an embedded deductible always better?",
        "a": "For a family where one person might have high costs, usually yes. It only changes the outcome when spending is uneven. If your family rarely uses care, the premium difference may matter more than the deductible design."
      },
      {
        "q": "Does a family deductible mean every person must meet it?",
        "a": "No. The family deductible is a shared target. In an embedded plan, individual members can trigger coverage earlier by reaching their own smaller deductible. In an aggregate plan, combined family spending must reach the full amount."
      },
      {
        "q": "Do copays count toward the deductible?",
        "a": "It depends on the plan. Many copays count toward the out-of-pocket maximum but not the deductible, and some services carry a copay before the deductible applies. Check the plan documents for each service type."
      },
      {
        "q": "Can my plan's out-of-pocket maximum be higher than the federal limit?",
        "a": "Non-grandfathered plans cannot set an in-network maximum for essential health benefits above the annual federal limit: $12,000 for an individual and $24,000 for a family in 2027. Plans may set lower figures."
      }
    ]
  },
  {
    "id": "basics-evidence-of-coverage-clauses",
    "title": "The seven clauses in your health plan contract that decide most disputes",
    "summary": "Marketing summaries are not the contract. Learn which documents control, and which seven clauses in your Evidence of Coverage or plan document usually decide whether a claim is paid.",
    "category": "basics",
    "minutes": 10,
    "updated": "2026-12-15",
    "sections": [
      {
        "heading": "The summary is not the contract",
        "blocks": [
          {
            "type": "p",
            "text": "Most people read the one-page summary of their health plan and never open the document that actually governs a dispute. When a claim is denied, the insurer does not argue from the summary. It argues from the contract: the Evidence of Coverage (EOC) or Certificate of Coverage for an individual or fully insured plan, or the Summary Plan Description (SPD) and underlying plan document for most employer plans."
          },
          {
            "type": "p",
            "text": "Knowing where the deciding language lives, and reading five or six specific clauses before you need them, is one of the cheapest ways to protect yourself. This guide covers which documents control and which clauses matter most."
          }
        ],
        "paragraphs": [
          "Most people read the one-page summary of their health plan and never open the document that actually governs a dispute. When a claim is denied, the insurer does not argue from the summary. It argues from the contract: the Evidence of Coverage (EOC) or Certificate of Coverage for an individual or fully insured plan, or the Summary Plan Description (SPD) and underlying plan document for most employer plans.",
          "Knowing where the deciding language lives, and reading five or six specific clauses before you need them, is one of the cheapest ways to protect yourself. This guide covers which documents control and which clauses matter most."
        ]
      },
      {
        "heading": "Which document controls",
        "blocks": [
          {
            "type": "p",
            "text": "The Summary of Benefits and Coverage (SBC) is a standardized, short comparison tool. It is useful for shopping, but it is a summary and says so. The EOC or plan document is the contract. If the two ever differ on a coverage question, the contract language is what an appeals reviewer or a court looks at."
          },
          {
            "type": "table",
            "head": [
              "Document",
              "Who gets it",
              "What it is for"
            ],
            "rows": [
              [
                "Summary of Benefits and Coverage",
                "Everyone, before enrolling",
                "Comparing plans on a standard form"
              ],
              [
                "Evidence or Certificate of Coverage",
                "Individual and fully insured group plans",
                "The detailed contract terms"
              ],
              [
                "Summary Plan Description and plan document",
                "Participants in most employer plans",
                "Describes and governs an employer-sponsored plan"
              ],
              [
                "Clinical or medical policy bulletins",
                "Available on the insurer's site",
                "How the insurer applies \"medical necessity\" to specific services"
              ]
            ]
          },
          {
            "type": "p",
            "text": "If you are in an employer plan covered by ERISA, you can request the plan documents in writing from the plan administrator. Administrators generally must provide them within 30 days, and a court can impose daily penalties when they do not. For other plans, ask the insurer for the full EOC and keep a copy for the plan year."
          }
        ],
        "paragraphs": [
          "The Summary of Benefits and Coverage (SBC) is a standardized, short comparison tool. It is useful for shopping, but it is a summary and says so. The EOC or plan document is the contract. If the two ever differ on a coverage question, the contract language is what an appeals reviewer or a court looks at.",
          "If you are in an employer plan covered by ERISA, you can request the plan documents in writing from the plan administrator. Administrators generally must provide them within 30 days, and a court can impose daily penalties when they do not. For other plans, ask the insurer for the full EOC and keep a copy for the plan year."
        ]
      },
      {
        "heading": "Clause 1: the definition of medical necessity",
        "blocks": [
          {
            "type": "p",
            "text": "Nearly every denial of a clinical service rests on this definition. Look for who decides, what standard applies, and what evidence counts. Some plans define necessary care by reference to generally accepted standards of medical practice. Others add cost-effectiveness or require that care be the \"least costly alternative.\" Those added words change what you can argue, so note them."
          }
        ],
        "paragraphs": [
          "Nearly every denial of a clinical service rests on this definition. Look for who decides, what standard applies, and what evidence counts. Some plans define necessary care by reference to generally accepted standards of medical practice. Others add cost-effectiveness or require that care be the \"least costly alternative.\" Those added words change what you can argue, so note them."
        ]
      },
      {
        "heading": "Clause 2: exclusions and limitations",
        "blocks": [
          {
            "type": "p",
            "text": "Exclusions remove services entirely, such as cosmetic procedures or certain alternative therapies. Limitations cap them: a visit limit for physical therapy, an annual dollar maximum, or an age restriction. Read the exclusions list start to finish once. Pay particular attention to exceptions inside an exclusion, because phrases such as \"except when needed to correct a functional impairment\" are where many appeals succeed."
          }
        ],
        "paragraphs": [
          "Exclusions remove services entirely, such as cosmetic procedures or certain alternative therapies. Limitations cap them: a visit limit for physical therapy, an annual dollar maximum, or an age restriction. Read the exclusions list start to finish once. Pay particular attention to exceptions inside an exclusion, because phrases such as \"except when needed to correct a functional impairment\" are where many appeals succeed."
        ]
      },
      {
        "heading": "Clause 3: experimental or investigational treatment",
        "blocks": [
          {
            "type": "p",
            "text": "This clause lets a plan refuse treatment it considers unproven. Look at the test it uses. Some plans require FDA approval and consistent evidence in peer-reviewed literature. Others consult a named technology assessment body. The wording determines what documentation your doctor needs to supply."
          }
        ],
        "paragraphs": [
          "This clause lets a plan refuse treatment it considers unproven. Look at the test it uses. Some plans require FDA approval and consistent evidence in peer-reviewed literature. Others consult a named technology assessment body. The wording determines what documentation your doctor needs to supply."
        ]
      },
      {
        "heading": "Clause 4: eligibility and effective dates",
        "blocks": [
          {
            "type": "p",
            "text": "This section says when coverage starts, when it ends, and what happens to dependents. It matters most around life changes: new jobs, divorce, a child aging off the plan, or a missed premium. Many surprise terminations trace back to a payment grace period or a dependent-verification deadline that was described here and nowhere else."
          }
        ],
        "paragraphs": [
          "This section says when coverage starts, when it ends, and what happens to dependents. It matters most around life changes: new jobs, divorce, a child aging off the plan, or a missed premium. Many surprise terminations trace back to a payment grace period or a dependent-verification deadline that was described here and nowhere else."
        ]
      },
      {
        "heading": "Clause 5: notice, authorization and timely filing",
        "blocks": [
          {
            "type": "p",
            "text": "Contracts set deadlines for notifying the plan about hospital admissions, getting prior authorization, and submitting claims. Out-of-network providers sometimes miss the claim filing window, which commonly ranges from ninety days to a year. If a rule says services \"must be authorized,\" find out who is responsible: you, or the provider."
          }
        ],
        "paragraphs": [
          "Contracts set deadlines for notifying the plan about hospital admissions, getting prior authorization, and submitting claims. Out-of-network providers sometimes miss the claim filing window, which commonly ranges from ninety days to a year. If a rule says services \"must be authorized,\" find out who is responsible: you, or the provider."
        ]
      },
      {
        "heading": "Clause 6: claims, grievance and appeal procedures",
        "blocks": [
          {
            "type": "p",
            "text": "Look for the deadline to appeal a denial, which for most plans is at least 180 days from the date of the denial notice, and the rules for urgent, pre-service and post-service reviews. Note whether the plan has one or two internal levels, how to request an external review, and where to send documents. Missing a deadline can end your options, so put it on a calendar the day you receive a denial."
          }
        ],
        "paragraphs": [
          "Look for the deadline to appeal a denial, which for most plans is at least 180 days from the date of the denial notice, and the rules for urgent, pre-service and post-service reviews. Note whether the plan has one or two internal levels, how to request an external review, and where to send documents. Missing a deadline can end your options, so put it on a calendar the day you receive a denial."
        ]
      },
      {
        "heading": "Clause 7: discretionary authority and governing law",
        "blocks": [
          {
            "type": "p",
            "text": "Self-funded employer plans often reserve \"discretionary authority\" to interpret the plan. In court, that can mean a judge reviews the decision only for abuse of discretion rather than deciding the question fresh. Some states restrict discretionary clauses in insured plans. This clause rarely affects what you do on day one, but it explains why the internal appeal record matters so much: it may be the main evidence a reviewer ever sees."
          }
        ],
        "paragraphs": [
          "Self-funded employer plans often reserve \"discretionary authority\" to interpret the plan. In court, that can mean a judge reviews the decision only for abuse of discretion rather than deciding the question fresh. Some states restrict discretionary clauses in insured plans. This clause rarely affects what you do on day one, but it explains why the internal appeal record matters so much: it may be the main evidence a reviewer ever sees."
        ]
      },
      {
        "heading": "A thirty-minute reading routine",
        "blocks": [
          {
            "type": "ol",
            "items": [
              "Download the EOC or SPD and search for \"medical necessity,\" \"experimental,\" \"exclusion,\" and \"appeal.\"",
              "Highlight any visit limits, annual maximums and prior-authorization lists that match your regular care.",
              "Write down the appeal deadline and the plan's phone number for member services.",
              "Save a PDF copy. Plans update documents each year, and you want the version that applied on your date of service.",
              "Re-read the same sections if you change plans, since wording differs even among plans from the same insurer."
            ]
          }
        ],
        "paragraphs": []
      }
    ],
    "faq": [
      {
        "q": "Can the insurer rely on something that is not in my contract?",
        "a": "Insurers often apply internal clinical guidelines. Ask for the specific guideline used on your claim. If it narrows coverage beyond the contract wording, say so in your appeal."
      },
      {
        "q": "Is the SBC legally binding?",
        "a": "The SBC is a required summary and must be accurate, but the contract governs detailed coverage questions. Rely on the EOC or plan document for the final word."
      },
      {
        "q": "What if my employer plan is self-funded?",
        "a": "Federal law governs your appeal rights, and the insurer may only be administering claims. Your SPD will say who decides and where to file an external review."
      },
      {
        "q": "How long should I keep these documents?",
        "a": "Keep each year's version at least until all claims from that year are fully resolved and any appeal window has closed."
      }
    ]
  },
  {
    "id": "basics-price-transparency-good-faith-estimates",
    "title": "Price transparency tools: getting a real cost estimate before you have a procedure",
    "summary": "Hospitals, insurers and providers now owe you price information. Learn how to use hospital price files, your insurer's cost tool and a Good Faith Estimate, and when a bill that exceeds the estimate can be disputed.",
    "category": "basics",
    "minutes": 10,
    "updated": "2026-12-14",
    "sections": [
      {
        "heading": "Why you rarely know the price until the bill arrives",
        "blocks": [
          {
            "type": "p",
            "text": "For most of modern health care, price was a secret until after treatment. Federal rules now require three kinds of disclosure, and used together they can narrow a large uncertainty into a range you can plan around. The tools are imperfect and enforcement is uneven, so the skill is knowing which one to use for which situation."
          }
        ],
        "paragraphs": [
          "For most of modern health care, price was a secret until after treatment. Federal rules now require three kinds of disclosure, and used together they can narrow a large uncertainty into a range you can plan around. The tools are imperfect and enforcement is uneven, so the skill is knowing which one to use for which situation."
        ]
      },
      {
        "heading": "Tool 1: your insurer's price comparison tool",
        "blocks": [
          {
            "type": "p",
            "text": "Under federal transparency rules for health plans, insurers must provide an online tool, and a phone option on request, that estimates what you will pay for covered items and services from a specific provider. Plans were first required to cover a list of 500 shoppable services and later all covered items and services. The tool should reflect your current deductible and accumulators."
          },
          {
            "type": "p",
            "text": "To use it well, search by the service name and by the billing code if your doctor gives you one. Compare at least two in-network facilities, and note whether the estimate is for a facility fee, a professional fee, or both. Screenshot the result. If the final bill differs materially, that screenshot is evidence in a conversation with your insurer."
          }
        ],
        "paragraphs": [
          "Under federal transparency rules for health plans, insurers must provide an online tool, and a phone option on request, that estimates what you will pay for covered items and services from a specific provider. Plans were first required to cover a list of 500 shoppable services and later all covered items and services. The tool should reflect your current deductible and accumulators.",
          "To use it well, search by the service name and by the billing code if your doctor gives you one. Compare at least two in-network facilities, and note whether the estimate is for a facility fee, a professional fee, or both. Screenshot the result. If the final bill differs materially, that screenshot is evidence in a conversation with your insurer."
        ]
      },
      {
        "heading": "Tool 2: hospital price files",
        "blocks": [
          {
            "type": "p",
            "text": "Hospitals must publish standard charges, including payer-specific negotiated rates, in a machine-readable file and display prices for a set of shoppable services in a consumer-friendly format. The files are large and compliance varies, but the shoppable-services display is often enough."
          },
          {
            "type": "p",
            "text": "Look for the exact service, such as an MRI of the lower back without contrast, find the negotiated rate for your insurer and plan, and compare it with the same service at a standalone imaging center. Outpatient imaging, lab work and colonoscopies frequently cost much less outside a hospital, and the price file makes the gap visible."
          }
        ],
        "paragraphs": [
          "Hospitals must publish standard charges, including payer-specific negotiated rates, in a machine-readable file and display prices for a set of shoppable services in a consumer-friendly format. The files are large and compliance varies, but the shoppable-services display is often enough.",
          "Look for the exact service, such as an MRI of the lower back without contrast, find the negotiated rate for your insurer and plan, and compare it with the same service at a standalone imaging center. Outpatient imaging, lab work and colonoscopies frequently cost much less outside a hospital, and the price file makes the gap visible."
        ]
      },
      {
        "heading": "Tool 3: the Good Faith Estimate",
        "blocks": [
          {
            "type": "p",
            "text": "If you are uninsured, or insured but choosing not to use insurance, you have a right to a Good Faith Estimate from the provider or facility before scheduled care. The estimate covers the expected charges for the primary service and any items or services reasonably expected to accompany it."
          },
          {
            "type": "table",
            "head": [
              "When you schedule",
              "The provider must give the estimate"
            ],
            "rows": [
              [
                "At least 10 business days before the service",
                "Within 3 business days of scheduling"
              ],
              [
                "3 to 9 business days before the service",
                "Within 1 business day of scheduling"
              ],
              [
                "Fewer than 3 business days before the service",
                "Not required, but you can still ask"
              ]
            ]
          },
          {
            "type": "p",
            "text": "You can also request an estimate before you schedule. Ask for it in writing, and ask each provider involved, since a surgery can involve the surgeon, an anesthesiologist, a facility and a lab."
          }
        ],
        "paragraphs": [
          "If you are uninsured, or insured but choosing not to use insurance, you have a right to a Good Faith Estimate from the provider or facility before scheduled care. The estimate covers the expected charges for the primary service and any items or services reasonably expected to accompany it.",
          "You can also request an estimate before you schedule. Ask for it in writing, and ask each provider involved, since a surgery can involve the surgeon, an anesthesiologist, a facility and a lab."
        ]
      },
      {
        "heading": "When the bill is much higher than the estimate",
        "blocks": [
          {
            "type": "p",
            "text": "If the final bill from a provider or facility is at least $400 more than the Good Faith Estimate from that same provider, you can start the federal patient-provider dispute resolution process. You must start within 120 calendar days of the date on the bill. A neutral reviewer compares the bill and the estimate, and there is a modest administrative fee."
          },
          {
            "type": "p",
            "text": "Keep the estimate, the bill and any messages from the provider. If you use this process, do not pay the disputed portion while the case is open without first asking how that interacts with collection."
          }
        ],
        "paragraphs": [
          "If the final bill from a provider or facility is at least $400 more than the Good Faith Estimate from that same provider, you can start the federal patient-provider dispute resolution process. You must start within 120 calendar days of the date on the bill. A neutral reviewer compares the bill and the estimate, and there is a modest administrative fee.",
          "Keep the estimate, the bill and any messages from the provider. If you use this process, do not pay the disputed portion while the case is open without first asking how that interacts with collection."
        ]
      },
      {
        "heading": "Questions to ask every time",
        "blocks": [
          {
            "type": "ol",
            "items": [
              "What are the billing codes for each part of this service?",
              "Is there a facility fee in addition to the professional fee?",
              "Is every provider involved in my care in network, including anesthesia, pathology and radiology?",
              "What would the self-pay or cash price be? It can sometimes be lower than the billed price with insurance, but cash payments may not count toward your deductible.",
              "Will this require prior authorization, and who is responsible for getting it?"
            ]
          }
        ],
        "paragraphs": []
      },
      {
        "heading": "Putting it together: a worked comparison",
        "blocks": [
          {
            "type": "p",
            "text": "Suppose you need a knee MRI. Your insurer's tool shows $620 at a hospital outpatient department and $260 at an independent imaging center, both in network. Your plan has a $3,000 deductible and you have paid $400 so far."
          },
          {
            "type": "p",
            "text": "At the hospital you would owe the full $620, because you are still in the deductible. At the independent center you would owe $260. The $360 gap is real money for the same scan. The only extra work is a phone call to confirm the center's network status and prior authorization, which you would need either way."
          }
        ],
        "paragraphs": [
          "Suppose you need a knee MRI. Your insurer's tool shows $620 at a hospital outpatient department and $260 at an independent imaging center, both in network. Your plan has a $3,000 deductible and you have paid $400 so far.",
          "At the hospital you would owe the full $620, because you are still in the deductible. At the independent center you would owe $260. The $360 gap is real money for the same scan. The only extra work is a phone call to confirm the center's network status and prior authorization, which you would need either way."
        ]
      },
      {
        "heading": "Limits to keep in mind",
        "blocks": [
          {
            "type": "p",
            "text": "Estimates are not guarantees, since complications and extra services change a bill. Insured patients using their benefits do not have the same federal estimate right that self-pay patients do, which is why the insurer's own tool matters. Ask your insurer whether it can give a written estimate for a planned procedure."
          }
        ],
        "paragraphs": [
          "Estimates are not guarantees, since complications and extra services change a bill. Insured patients using their benefits do not have the same federal estimate right that self-pay patients do, which is why the insurer's own tool matters. Ask your insurer whether it can give a written estimate for a planned procedure."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I have to be uninsured to get a Good Faith Estimate?",
        "a": "The federal estimate right applies to uninsured patients and to insured patients who choose not to use their insurance. If you use insurance, rely on your plan's price comparison tool and ask the provider for billing codes."
      },
      {
        "q": "Is the estimate a contract?",
        "a": "No. It is an estimate of expected charges, but the $400 dispute process gives it real weight if the bill is far higher."
      },
      {
        "q": "What if a hospital has no usable price file?",
        "a": "Ask the billing department for the price of each billing code, and report persistent noncompliance to the Centers for Medicare & Medicaid Services."
      },
      {
        "q": "Will paying cash count toward my deductible?",
        "a": "Often not, unless your plan accepts the receipt. Ask your insurer before choosing self-pay if you expect to have other costs this year."
      }
    ]
  }
];
