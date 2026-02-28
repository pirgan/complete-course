# Guided Onboarding: Impact Estimate
**TaskFlow | Senior PM, Activation | Q4**

---

## Current State

| Metric | Value |
|--------|-------|
| New signups/month | 5,000 |
| Activation rate | 45% |
| Activated users/month | 2,250 |
| Median time to first completed task | 45 minutes |
| Paying customer conversion rate | 60% |
| ARPU | $12/month |
| Average customer lifetime | 24 months |
| LTV per activated user | $172.80 ($12 × 60% × 24 months) |

---

## Projected Impact (Realistic Scenario)

### Users Affected
- 5,000 new signups/month
- 70% adoption assumed (gradual rollout to new signups only)
- **3,500 users/month exposed to Guided Onboarding**

### Expected Lift: 45% → 58% activation (+13 percentage points)

**Reasoning:**
- Survey data shows 60% of drop-off is caused by blank canvas confusion
- If we eliminate that confusion with example tasks, we can conservatively recover ~30% of that drop-off
- Math: Recover 30% of 60% drop-off = ~18pp recovery, being conservative → **13pp lift**

### Business Impact

| Metric | Calculation | Result |
|--------|-------------|--------|
| Current activated users | 3,500 × 45% | 1,575/month |
| Projected activated users | 3,500 × 58% | 2,030/month |
| **Incremental impact** | 2,030 - 1,575 | **+455/month** |

### Revenue

| Metric | Calculation | Result |
|--------|-------------|--------|
| Monthly MRR impact | 455 × $12 × 60% conversion | $3,276 MRR |
| Annual ARR impact | $3,276 × 12 | **$39,312 ARR** |
| 3-year LTV value | 455 × 12 months × $172.80 | **$943,296** |

---

## Investment

| Item | Cost |
|------|------|
| Engineering (4 eng-months) | $100,000 |
| Design | Included |
| **Total** | **$100,000** |

---

## ROI Analysis

| Timeframe | Revenue | Cost | ROI |
|-----------|---------|------|-----|
| Year 1 | $39,312 | $100,000 | **0.39x** |
| 3-year LTV | $943,296 | $100,000 | **9.4x** 🎯 |

### Important Notes on Year 1 ROI
Year 1 ROI is less than 1x — we don't break even immediately. However:
- The 3-year LTV ROI of **9.4x** is extremely strong
- We are not modeling retention improvements (activated users stay 2.5x longer — historical data)
- Fixing activation unblocks growth at scale: we cannot scale if 55% of signups fail to activate
- This model is conservative: 30% recovery of drop-off, 70% adoption

---

## Assumptions

| Assumption | Value | Risk |
|------------|-------|------|
| Monthly signups | 5,000 | Low — based on Q4 data |
| Adoption rate | 70% | Medium — some users may skip |
| Activation lift | +13pp | Medium — based on survey data reasoning |
| Conversion to paid | 60% | Low — historical company data |
| ARPU | $12/month | Low — current pricing |
| Customer lifetime | 24 months | Medium — could be higher or lower |

---

## Next Steps

1. Review three-scenario model (pessimistic / realistic / optimistic)
2. Get leadership alignment on investment decision
3. Engineering kickoff and sprint planning
4. A/B test design (treatment vs control)
