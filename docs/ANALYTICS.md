# LifeDrop Platform Analytics Architecture

## 1. Overview
LifeDrop provides an analytics layer serving dedicated operational data to Hospital Staff and platform-wide insights to Administrators.

---

## 2. Potential Donor Coverage Gap Analysis

### Formula
$$\text{Coverage Gap} = \text{Registered Donors in District} - \text{Active Requests in District}$$

- **Positive (+ Surplus)**: Indicates a sufficient registered donor buffer in the district.
- **Negative (- Deficit)**: Indicates a shortage of registered donors relative to active patient requests in that district.

### Clarification & Boundaries
> [!IMPORTANT]
> The **Potential Donor Coverage Gap** measures registered LifeDrop donor representations against platform requests. It does **NOT** represent total clinical blood bank stock levels held by the National Blood Transfusion Service (NBTS).

---

## 3. Historical Regional Need Context Benchmark
LifeDrop incorporates 2023 official national benchmark collection data for regional awareness:
- **Jaffna Cluster 2023 Collections**: 14,013 units
- **Kilinochchi 2023 Collections**: 1,332 units
- **National Total 2023 Collections**: 466,061 units (vs ~450,000 national demand)

All historical figures are explicitly tagged with a **Data Freshness Indicator** (`Source year: 2023 - Historical Context`) to prevent confusion with real-time platform data.
