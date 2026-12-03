# Facts requiring Reshma's confirmation before publication

These items are intentionally **not silently reconciled**. The site currently uses conservative facts mainly from the supplied QA-focused CVs; see `data/portfolio.ts` to update them.

| Question | Conflict / source | Current site decision |
| --- | --- | --- |
| Experience length | QA-focused CVs and GitHub profile say **7+ years**; LinkedIn export says **over 8 years**; the Zalando/ZEOS CV says **5+ years**. | Display **7+**, consistent with two detailed CVs and GitHub; validate the career total and any gaps. |
| Alpha Cloud Labs dates | Focused CVs: **Nov 2019–Jan 2022**; LinkedIn export: **Oct 2017–Jul 2023**, overlapping RS2 dates. | Use **Nov 2019–Jan 2022** as more consistent with the detailed CVs. Confirm the complete employment history and whether an earlier or later position should be shown. |
| RS2 dates and title | Focused CVs: **Mar 2023–Apr 2024**, title Automation Test Analyst; LinkedIn export: **Jan 2023–Mar 2024**, Test Automation Engineer. | Use **Mar 2023–Apr 2024**, Automation Test Analyst. |
| SpinCity dates | Focused CVs: **Apr 2024–Aug 2025**; LinkedIn export: **Apr 2024–Sep 2025**. | Use **Apr 2024–Aug 2025**. |
| Employer branding | Several documents use **Synovatech**; LinkedIn uses **SYNOVA TECH**. Likewise **SpinCity Solutions / Spincitysolution**. | Display **Synovatech** and **SpinCity Solutions** for readability; confirm registered brands. |
| Msquare role/location | LinkedIn export: **AI Automation Intern from Aug 2026**, but focused CVs omit it; source does not establish work location. | Include the role and date, but no inferred location. Confirm current status, employer naming and work location. |
| 80% automation coverage | LinkedIn export and a Synovatech detail describe **80%** of smoke/regression test cases automated, but no independent denominator or measurement methodology is available. | Omit it from headline metrics. It can be added to a narrative once measurement scope is confirmed. |
| Three brands and three hubs | Focused CVs describe **three new brands and three delivery hubs** using one framework. | Display 3 + 3, with the precise adoption context rather than implying all brands in a company. |
| 40% faster regressions | Multiple focused CVs describe **40% shorter regression pipelines**, measured before/after parallel runs. | Display as documented. |
| Preferred resume | Several tailored CVs provided. One version contains personal phone details, which the brief says not to expose without approval. | Default download is `public/Reshma_CR_Resume.pdf`, a **phone-redacted copy of the QA Automation Engineer CV**. Confirm whether to use another version or prepare an updated current CV. |
| Live demo / project metrics | Public GitHub READMEs show personal demonstrations with controlled failures, not verified production performance. | Architecture and lab are clearly labeled as educational/demonstration. No fabricated client or production metrics. |
| Live website domain | No deployment address has been provided. | Set `NEXT_PUBLIC_SITE_URL` at deployment to replace the fallback example.com URLs in SEO files. |

## Document sources inspected
- `Profile-6(1).pdf` (3 pages): LinkedIn profile export.
- `Reshma_CR_Senior_QA_(1).pdf` (2 pages): senior QA profile and projects.
- `Reshma_CR_QA_Automation_Engineer(1).pdf` (2 pages): automation-focused CV.
- `Reshma_CR_Zalando_ZEOS_CV_Final_Page2_Balanced.pdf` (2 pages): role-targeted CV.
- `https://github.com/chinchu12/release-quality-agent` (public README and architecture, checked November 2026).
- `https://github.com/chinchu12/playwright-ai-quality-framework` (public README and guardrail description, checked November 2026).
- `https://github.com/chinchu12` (public GitHub profile, checked November 2026).

The LinkedIn public page was not fully accessible without an authenticated session; the supplied export supplied that context. No public headshot was used because identity could not be verified from search results.
