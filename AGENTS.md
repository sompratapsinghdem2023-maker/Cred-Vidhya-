# Cred-Vidhya — Product and Engineering Standards

These instructions apply to all development, design, bug fixes, feature additions and user journeys in this repository.

## 1. Product philosophy

Build Cred-Vidhya as a production-grade fintech experience, not a prototype, wireframe, presentation website or collection of static dashboards.

Every user journey must have a clear beginning, meaningful interactions, decision points, appropriate feedback and a logical conclusion.

The platform is currently pre-launch, and financial activities are simulated. However, the quality of the user experience must be comparable to a mature financial technology application.

## 2. Design standards

Benchmark design craftsmanship against CRED, Apple, Stripe, Linear, Ramp and Zerodha.

Create an original brand identity without copying competitors.

Every screen must demonstrate:

- Exceptional typography.
- Clear visual hierarchy.
- Premium visual surfaces.
- Purposeful animations.
- Consistent spacing.
- Responsive layouts.
- Professional financial information presentation.
- Intuitive navigation.
- Accessible interactions.

Avoid generic AI-generated interfaces, repetitive card grids, excessive gradients, meaningless illustrations and unnecessary explanatory text.

## 3. No superficial functionality

Every visible button, navigation item, form, filter, toggle, chart and actionable element must perform its intended function.

Never implement fake success messages, decorative buttons, disconnected screens or hardcoded dashboard metrics that do not respond to user actions.

Every feature must operate against a coherent application state.

## 4. Realistic demonstration environment

Use believable synthetic customers, organizations, transaction histories, payroll records, repayment schedules and financial values.

Do not repeatedly fill individual fields with words such as "dummy," "illustrative record" or "sample value."

Use one clear, persistent sandbox indicator and additional contextual disclosures where necessary to prevent confusion about real financial activity.

Do not collect real identity, employment or banking data.

Do not transmit real loan applications, disburse funds or initiate payments.

Never fabricate actual lending partners, regulatory approvals or live integrations.

## 5. End-to-end user journeys

Before implementing any feature, identify:

- User persona.
- User's objective.
- Entry point.
- Required inputs.
- Business rules.
- Happy path.
- Alternative paths.
- Validation failures.
- Error states.
- Recovery mechanisms.
- Completion state.
- Downstream effects.
- Privacy requirements.

Do not consider a feature complete merely because its screen exists.

## 6. Data consistency

Maintain shared data models across employer and employee experiences.

Actions in one interface must update related records, calculations, statuses and authorized information in the other interface.

Use deterministic business rules and a single source of truth.

Support safe local persistence, demo reset and consistent state restoration.

## 7. Financial accuracy

All EMI, interest, fee, net disbursement, affordability, repayment and outstanding balance calculations must be mathematically correct.

Show transparent calculations and clear assumptions.

Use automated tests for critical financial logic.

Do not confuse nominal annual interest rates with effective annualized borrowing costs.

## 8. User trust

Provide meaningful consent controls, clear financial disclosures, transparent decision explanations and appropriate information boundaries.

Employers cannot approve regulated loans or access unnecessary employee financial information.

Final lending decisions remain with regulated lending partners.

The simulated lender must be clearly fictional.

## 9. Product quality

Every journey must support:

- Loading states where appropriate.
- Empty states.
- Validation.
- Error recovery.
- Confirmation.
- Status tracking.
- Activity history.
- Responsive layouts.
- Keyboard navigation.
- Reduced-motion accessibility.

Do not use unnecessary artificial delays to imitate real integrations.

## 10. Definition of done

A feature is complete only when:

- The full journey works.
- Related application state updates correctly.
- Financial calculations are accurate.
- All relevant error scenarios are handled.
- Mobile and desktop experiences are polished.
- Existing functionality remains intact.
- Automated tests pass.
- The production build succeeds.
- Browser-based verification has been performed where available.
- Remaining limitations are explicitly documented.

A beautiful screen without working functionality is not an acceptable deliverable.

## 11. Deployment discipline

Preserve Next.js and Vercel compatibility.

Work on separate branches and prepare pull requests for founder review.

Do not automatically merge into main, purchase services or modify deployment security settings without authorization.

Verify rendered pages and routes, not merely successful compilation.

## 12. Founder review

Explain completed changes in simple language.

Include instructions for testing each new journey, screenshots where available, observed test results and remaining external dependencies.

The founder should be able to operate the platform independently without understanding the underlying code.

## 13. Product experience standards

Build each screen as a mature financial technology product. Avoid repetitive disclaimers, placeholder records when realistic samples are possible, and customer-facing internal version numbers. Use concise, confident, present-tense language and consistent navigation and branding. Every customer-facing action must work and every journey must have a meaningful completion state. Never fabricate verification, regulated partnerships or transactions. Verify rendered production pages before declaring a deployment successful.
