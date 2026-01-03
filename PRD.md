# Product Requirements Document (PRD)
# DentaFast - High-Performance Dental Clinic Management System

**Version:** 1.0
**Date:** January 2026
**Status:** Draft

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Goals & Objectives](#3-goals--objectives)
4. [Target Users](#4-target-users)
5. [Functional Requirements](#5-functional-requirements)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Performance Architecture](#7-performance-architecture)
8. [System Architecture](#8-system-architecture)
9. [Database Design](#9-database-design)
10. [API Specifications](#10-api-specifications)
11. [User Interface Requirements](#11-user-interface-requirements)
12. [Security Requirements](#12-security-requirements)
13. [Integration Requirements](#13-integration-requirements)
14. [Deployment Strategy](#14-deployment-strategy)
15. [Success Metrics](#15-success-metrics)
16. [Appendix](#16-appendix)

---

## 1. Executive Summary

### 1.1 Product Vision

DentaFast is a blazing-fast, locally-deployed web application designed to manage all aspects of a dental clinic's operations. The system prioritizes **sub-100ms response times** for all critical operations, ensuring staff can work without waiting for the system.

### 1.2 Key Differentiators

- **Instant Response:** All UI interactions respond in under 50ms
- **Offline-First:** Full functionality without internet connection
- **Local Deployment:** Data stays on-premise for maximum privacy
- **Optimistic UI:** Actions appear instant with background sync

### 1.3 Scope

This PRD covers a complete dental clinic management solution including:
- Patient management
- Appointment scheduling
- Treatment planning and records
- Billing and invoicing
- Inventory management
- Staff management
- Reporting and analytics

---

## 2. Problem Statement

### 2.1 Current Challenges

Local dental clinics face several operational challenges:

| Challenge | Impact |
|-----------|--------|
| Slow legacy software | Staff frustration, longer patient wait times |
| Cloud dependency | System unusable during internet outages |
| Data privacy concerns | Patient data stored on third-party servers |
| Complex interfaces | Extended training time, input errors |
| Poor integration | Manual data transfer between systems |

### 2.2 Market Gap

Existing solutions are either:
- **Cloud-based:** Latency issues, privacy concerns, internet dependency
- **Legacy desktop apps:** Outdated UI, poor performance, no web access
- **Enterprise solutions:** Over-complicated, expensive, slow

### 2.3 Opportunity

A locally-deployed, high-performance web application that combines modern UI/UX with desktop-class speed and reliability.

---

## 3. Goals & Objectives

### 3.1 Primary Goals

| Goal | Target | Priority |
|------|--------|----------|
| Response Time | < 50ms for UI, < 100ms for data operations | P0 |
| Uptime | 99.9% availability | P0 |
| Data Load Time | < 200ms for any list/table | P0 |
| Search Speed | < 30ms for patient/appointment lookup | P0 |

### 3.2 Business Objectives

1. **Reduce patient check-in time** by 60%
2. **Increase appointment throughput** by 25%
3. **Eliminate double-bookings** to 0%
4. **Reduce billing errors** by 90%
5. **Enable same-day reporting** with instant analytics

### 3.3 Success Criteria

- System handles 50+ concurrent users without degradation
- All pages load in under 1 second on first visit
- Subsequent page navigations in under 100ms
- Zero data loss during power/network failures

---

## 4. Target Users

### 4.1 User Personas

#### Persona 1: Front Desk Receptionist (Primary)
- **Name:** Sarah
- **Age:** 28
- **Tech Comfort:** Moderate
- **Daily Tasks:**
  - Check-in 40-60 patients
  - Schedule 30-50 appointments
  - Handle 50+ phone calls
  - Process 20-30 payments
- **Pain Points:**
  - Waiting for slow systems during busy hours
  - Switching between multiple applications
  - Searching for patient records
- **Needs:**
  - Instant patient lookup
  - One-click appointment booking
  - Quick payment processing

#### Persona 2: Dentist
- **Name:** Dr. Michael
- **Age:** 45
- **Tech Comfort:** Low-Moderate
- **Daily Tasks:**
  - View patient history
  - Document treatments
  - Review X-rays and images
  - Create treatment plans
- **Pain Points:**
  - Time wasted navigating complex menus
  - Slow loading of patient records
  - Difficulty viewing treatment history
- **Needs:**
  - Quick access to patient charts
  - Easy treatment documentation
  - Fast image loading

#### Persona 3: Clinic Manager/Owner
- **Name:** Dr. Jennifer
- **Age:** 52
- **Tech Comfort:** Moderate
- **Daily Tasks:**
  - Review daily/weekly reports
  - Monitor clinic performance
  - Manage staff schedules
  - Oversee billing
- **Pain Points:**
  - Reports take too long to generate
  - No real-time visibility into operations
  - Complex financial reconciliation
- **Needs:**
  - Real-time dashboard
  - One-click report generation
  - Financial overview

#### Persona 4: Dental Hygienist/Assistant
- **Name:** Maria
- **Age:** 32
- **Tech Comfort:** Moderate
- **Daily Tasks:**
  - Record clinical notes
  - Update patient charts
  - Manage inventory usage
  - Assist with procedures
- **Needs:**
  - Quick note entry
  - Easy chart updates
  - Simple inventory tracking

### 4.2 User Access Levels

| Role | Access Level | Permissions |
|------|--------------|-------------|
| Super Admin | Full | All features + system config |
| Clinic Owner | Full | All features except system config |
| Dentist | Clinical + Limited Admin | Patient records, treatments, own schedule |
| Hygienist | Clinical | Patient records, treatments, notes |
| Receptionist | Front Desk | Appointments, billing, patient info |
| Billing Staff | Financial | Invoices, payments, financial reports |

---

## 5. Functional Requirements

### 5.1 Patient Management

#### 5.1.1 Patient Registration
| ID | Requirement | Priority |
|----|-------------|----------|
| PM-001 | Register new patient with demographics | P0 |
| PM-002 | Capture contact information (multiple phones, email) | P0 |
| PM-003 | Record emergency contact details | P1 |
| PM-004 | Store insurance information | P0 |
| PM-005 | Upload patient photo | P2 |
| PM-006 | Record medical history questionnaire | P0 |
| PM-007 | Capture allergies and medications | P0 |
| PM-008 | Store consent forms (digital signature) | P1 |
| PM-009 | Generate unique patient ID | P0 |
| PM-010 | Duplicate patient detection | P1 |

#### 5.1.2 Patient Search & Lookup
| ID | Requirement | Priority |
|----|-------------|----------|
| PM-011 | Search by name (partial match, fuzzy) | P0 |
| PM-012 | Search by phone number | P0 |
| PM-013 | Search by patient ID | P0 |
| PM-014 | Search by date of birth | P1 |
| PM-015 | Advanced multi-field search | P1 |
| PM-016 | Recent patients quick access | P0 |
| PM-017 | Search results in < 30ms | P0 |

#### 5.1.3 Patient Profile
| ID | Requirement | Priority |
|----|-------------|----------|
| PM-018 | View complete patient profile | P0 |
| PM-019 | Edit patient information | P0 |
| PM-020 | View appointment history | P0 |
| PM-021 | View treatment history | P0 |
| PM-022 | View billing history | P0 |
| PM-023 | View attached documents/images | P1 |
| PM-024 | Add clinical notes | P0 |
| PM-025 | Flag patient (VIP, difficult, etc.) | P2 |
| PM-026 | Merge duplicate patient records | P2 |

### 5.2 Appointment Management

#### 5.2.1 Scheduling
| ID | Requirement | Priority |
|----|-------------|----------|
| AP-001 | Visual calendar view (day/week/month) | P0 |
| AP-002 | Drag-and-drop appointment scheduling | P0 |
| AP-003 | Multi-provider calendar view | P0 |
| AP-004 | Appointment type configuration | P0 |
| AP-005 | Default duration per appointment type | P0 |
| AP-006 | Color-coded appointments by type/status | P0 |
| AP-007 | Recurring appointment creation | P1 |
| AP-008 | Block time slots (lunch, meetings) | P1 |
| AP-009 | Provider availability management | P0 |
| AP-010 | Double-booking prevention | P0 |
| AP-011 | Overbooking with warning | P2 |
| AP-012 | Wait list management | P2 |

#### 5.2.2 Appointment Operations
| ID | Requirement | Priority |
|----|-------------|----------|
| AP-013 | Quick appointment creation (< 3 clicks) | P0 |
| AP-014 | Reschedule with drag-and-drop | P0 |
| AP-015 | Cancel appointment with reason | P0 |
| AP-016 | No-show marking | P0 |
| AP-017 | Appointment confirmation status | P0 |
| AP-018 | Check-in patient | P0 |
| AP-019 | Check-out patient | P0 |
| AP-020 | Appointment notes | P1 |
| AP-021 | Link to patient treatment plan | P1 |

#### 5.2.3 Reminders & Notifications
| ID | Requirement | Priority |
|----|-------------|----------|
| AP-022 | SMS appointment reminders | P1 |
| AP-023 | Email appointment reminders | P1 |
| AP-024 | Configurable reminder timing | P1 |
| AP-025 | Recall reminders for routine visits | P2 |
| AP-026 | Birthday greetings | P3 |

### 5.3 Clinical Management

#### 5.3.1 Dental Charting
| ID | Requirement | Priority |
|----|-------------|----------|
| CL-001 | Interactive dental chart (adult/child) | P0 |
| CL-002 | Record existing conditions per tooth | P0 |
| CL-003 | Record treatments per tooth | P0 |
| CL-004 | Periodontal charting | P1 |
| CL-005 | Chart history timeline | P1 |
| CL-006 | Visual condition indicators | P0 |
| CL-007 | Quick condition entry shortcuts | P0 |
| CL-008 | Print dental chart | P1 |

#### 5.3.2 Treatment Planning
| ID | Requirement | Priority |
|----|-------------|----------|
| CL-009 | Create treatment plan | P0 |
| CL-010 | Add procedures to plan | P0 |
| CL-011 | Procedure cost estimation | P0 |
| CL-012 | Insurance coverage estimation | P1 |
| CL-013 | Patient portion calculation | P1 |
| CL-014 | Treatment plan approval workflow | P1 |
| CL-015 | Treatment plan print/email | P1 |
| CL-016 | Track plan completion status | P0 |
| CL-017 | Alternative treatment options | P2 |

#### 5.3.3 Treatment Records
| ID | Requirement | Priority |
|----|-------------|----------|
| CL-018 | Record completed procedures | P0 |
| CL-019 | Link procedures to teeth | P0 |
| CL-020 | Record treating provider | P0 |
| CL-021 | Clinical notes per procedure | P0 |
| CL-022 | Procedure templates | P1 |
| CL-023 | Quick note templates | P1 |
| CL-024 | Voice-to-text notes | P3 |

#### 5.3.4 Imaging & Documents
| ID | Requirement | Priority |
|----|-------------|----------|
| CL-025 | Upload X-ray images | P1 |
| CL-026 | Upload intraoral photos | P1 |
| CL-027 | Image viewer with zoom/pan | P1 |
| CL-028 | Image annotation tools | P2 |
| CL-029 | Before/after comparisons | P2 |
| CL-030 | Document attachment to patient | P1 |
| CL-031 | Image compression for fast loading | P0 |

#### 5.3.5 Prescriptions
| ID | Requirement | Priority |
|----|-------------|----------|
| CL-032 | Create prescriptions | P1 |
| CL-033 | Drug database with common dental meds | P1 |
| CL-034 | Dosage templates | P1 |
| CL-035 | Drug interaction warnings | P2 |
| CL-036 | Allergy alerts | P1 |
| CL-037 | Print/email prescriptions | P1 |
| CL-038 | Prescription history | P1 |

### 5.4 Billing & Invoicing

#### 5.4.1 Fee Management
| ID | Requirement | Priority |
|----|-------------|----------|
| BL-001 | Procedure fee schedule | P0 |
| BL-002 | Multiple fee schedules (insurance-specific) | P1 |
| BL-003 | Fee schedule import/export | P2 |
| BL-004 | Automatic fee updates | P2 |

#### 5.4.2 Invoicing
| ID | Requirement | Priority |
|----|-------------|----------|
| BL-005 | Generate invoice from treatments | P0 |
| BL-006 | Manual invoice creation | P1 |
| BL-007 | Apply discounts | P0 |
| BL-008 | Tax calculation | P0 |
| BL-009 | Invoice printing | P0 |
| BL-010 | Email invoice | P1 |
| BL-011 | Invoice templates customization | P2 |

#### 5.4.3 Payments
| ID | Requirement | Priority |
|----|-------------|----------|
| BL-012 | Record cash payments | P0 |
| BL-013 | Record card payments | P0 |
| BL-014 | Record check payments | P1 |
| BL-015 | Split payments | P1 |
| BL-016 | Payment plans/installments | P2 |
| BL-017 | Generate receipts | P0 |
| BL-018 | Refund processing | P1 |
| BL-019 | Daily cash reconciliation | P1 |

#### 5.4.4 Insurance
| ID | Requirement | Priority |
|----|-------------|----------|
| BL-020 | Insurance plan management | P1 |
| BL-021 | Patient insurance linking | P1 |
| BL-022 | Coverage verification | P2 |
| BL-023 | Claim generation | P2 |
| BL-024 | Claim status tracking | P2 |
| BL-025 | EOB recording | P2 |

#### 5.4.5 Accounts
| ID | Requirement | Priority |
|----|-------------|----------|
| BL-026 | Patient account balance | P0 |
| BL-027 | Account statements | P1 |
| BL-028 | Aging report | P1 |
| BL-029 | Collection flags | P2 |
| BL-030 | Payment reminders | P2 |

### 5.5 Inventory Management

| ID | Requirement | Priority |
|----|-------------|----------|
| IN-001 | Item catalog management | P1 |
| IN-002 | Stock level tracking | P1 |
| IN-003 | Low stock alerts | P1 |
| IN-004 | Stock adjustment | P1 |
| IN-005 | Purchase order creation | P2 |
| IN-006 | Supplier management | P2 |
| IN-007 | Expiry date tracking | P2 |
| IN-008 | Usage reports | P2 |
| IN-009 | Inventory valuation | P2 |

### 5.6 Staff Management

| ID | Requirement | Priority |
|----|-------------|----------|
| ST-001 | Staff profiles | P1 |
| ST-002 | Role-based access control | P0 |
| ST-003 | Staff scheduling | P1 |
| ST-004 | Time tracking | P2 |
| ST-005 | Performance metrics | P2 |
| ST-006 | Commission tracking | P2 |

### 5.7 Reporting & Analytics

#### 5.7.1 Operational Reports
| ID | Requirement | Priority |
|----|-------------|----------|
| RP-001 | Daily appointment list | P0 |
| RP-002 | Patient visit summary | P1 |
| RP-003 | No-show report | P1 |
| RP-004 | Appointment utilization | P1 |
| RP-005 | Provider productivity | P1 |

#### 5.7.2 Financial Reports
| ID | Requirement | Priority |
|----|-------------|----------|
| RP-006 | Daily collections | P0 |
| RP-007 | Revenue by procedure | P1 |
| RP-008 | Revenue by provider | P1 |
| RP-009 | Outstanding balances | P1 |
| RP-010 | Insurance aging | P2 |
| RP-011 | Profit & Loss summary | P2 |

#### 5.7.3 Clinical Reports
| ID | Requirement | Priority |
|----|-------------|----------|
| RP-012 | Procedures performed | P1 |
| RP-013 | Treatment plan conversion | P2 |
| RP-014 | Recall due list | P1 |
| RP-015 | Patient demographics | P2 |

#### 5.7.4 Dashboard
| ID | Requirement | Priority |
|----|-------------|----------|
| RP-016 | Real-time dashboard | P0 |
| RP-017 | Key metrics widgets | P0 |
| RP-018 | Customizable dashboard | P2 |
| RP-019 | Dashboard refresh < 1 second | P0 |

---

## 6. Non-Functional Requirements

### 6.1 Performance Requirements

| Metric | Target | Maximum |
|--------|--------|---------|
| Page Load (First) | < 500ms | 1000ms |
| Page Load (Cached) | < 50ms | 100ms |
| API Response | < 50ms | 100ms |
| Search Response | < 30ms | 50ms |
| Report Generation | < 500ms | 2000ms |
| Image Load | < 200ms | 500ms |
| Database Query | < 10ms | 50ms |
| UI Interaction | < 16ms | 50ms |

### 6.2 Scalability Requirements

| Metric | Requirement |
|--------|-------------|
| Concurrent Users | 50+ without degradation |
| Patient Records | 100,000+ records |
| Appointment Records | 1,000,000+ records |
| Transaction Records | 5,000,000+ records |
| Document Storage | 500GB+ capacity |

### 6.3 Availability Requirements

| Metric | Target |
|--------|--------|
| Uptime | 99.9% |
| Recovery Time Objective (RTO) | < 1 hour |
| Recovery Point Objective (RPO) | < 5 minutes |
| Planned Downtime | < 4 hours/month |

### 6.4 Usability Requirements

- Maximum 3 clicks to reach any function
- Keyboard shortcuts for all common actions
- Consistent UI patterns throughout
- Mobile-responsive design
- Accessibility compliance (WCAG 2.1 AA)
- Training time < 4 hours for basic operations

### 6.5 Compatibility Requirements

| Browser | Minimum Version |
|---------|-----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Edge | 90+ |
| Safari | 14+ |

| Device | Support |
|--------|---------|
| Desktop (1920x1080) | Full |
| Laptop (1366x768) | Full |
| Tablet (768px+) | Full |
| Mobile (320px+) | Limited (view-only dashboards) |

---

## 7. Performance Architecture

### 7.1 Performance Strategy Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                    PERFORMANCE LAYERS                           │
├─────────────────────────────────────────────────────────────────┤
│  Layer 1: CLIENT-SIDE OPTIMIZATION                              │
│  ├── Service Worker (Offline Cache)                             │
│  ├── IndexedDB (Local Data Store)                               │
│  ├── Virtual DOM (React/Vue)                                    │
│  ├── Code Splitting & Lazy Loading                              │
│  └── Optimistic UI Updates                                      │
├─────────────────────────────────────────────────────────────────┤
│  Layer 2: NETWORK OPTIMIZATION                                  │
│  ├── HTTP/2 Multiplexing                                        │
│  ├── Brotli/Gzip Compression                                    │
│  ├── CDN for Static Assets                                      │
│  ├── WebSocket for Real-time                                    │
│  └── GraphQL (Reduce Over-fetching)                             │
├─────────────────────────────────────────────────────────────────┤
│  Layer 3: SERVER OPTIMIZATION                                   │
│  ├── In-Memory Caching (Redis)                                  │
│  ├── Connection Pooling                                         │
│  ├── Query Optimization                                         │
│  ├── Response Streaming                                         │
│  └── Background Job Processing                                  │
├─────────────────────────────────────────────────────────────────┤
│  Layer 4: DATABASE OPTIMIZATION                                 │
│  ├── Proper Indexing Strategy                                   │
│  ├── Query Plan Optimization                                    │
│  ├── Read Replicas (if needed)                                  │
│  ├── Denormalization (strategic)                                │
│  └── Materialized Views                                         │
└─────────────────────────────────────────────────────────────────┘
```

### 7.2 Client-Side Performance

#### 7.2.1 Offline-First Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                     BROWSER                                   │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    APPLICATION                           │ │
│  │  ┌──────────┐    ┌──────────┐    ┌──────────────────┐  │ │
│  │  │  React   │───▶│  State   │───▶│   IndexedDB      │  │ │
│  │  │   UI     │    │  Store   │    │  (Local Cache)   │  │ │
│  │  └──────────┘    └──────────┘    └──────────────────┘  │ │
│  │       │               │                   │             │ │
│  │       ▼               ▼                   ▼             │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │              SERVICE WORKER                       │  │ │
│  │  │  ┌─────────┐  ┌─────────┐  ┌─────────────────┐   │  │ │
│  │  │  │ Cache   │  │  Sync   │  │  Background     │   │  │ │
│  │  │  │ Manager │  │  Queue  │  │  Sync           │   │  │ │
│  │  │  └─────────┘  └─────────┘  └─────────────────┘   │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  └─────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌──────────────────┐
                    │     SERVER       │
                    └──────────────────┘
```

#### 7.2.2 Optimistic UI Pattern

```javascript
// Pseudocode for optimistic updates
async function createAppointment(data) {
  // 1. Generate temporary ID
  const tempId = generateTempId();

  // 2. Immediately update UI (optimistic)
  dispatch({ type: 'ADD_APPOINTMENT', payload: { ...data, id: tempId, status: 'pending' } });

  // 3. Send to server in background
  try {
    const result = await api.createAppointment(data);
    // 4. Replace temp with real data
    dispatch({ type: 'CONFIRM_APPOINTMENT', tempId, realData: result });
  } catch (error) {
    // 5. Rollback on failure
    dispatch({ type: 'ROLLBACK_APPOINTMENT', tempId });
    showError('Failed to create appointment');
  }
}
```

#### 7.2.3 Virtual List for Large Data

```
┌────────────────────────────────────────┐
│         Patient List (10,000 items)    │
├────────────────────────────────────────┤
│  ░░░░░░░░░░░░░░░░░░ (not rendered)     │  ▲
│  ░░░░░░░░░░░░░░░░░░                    │  │
├────────────────────────────────────────┤  │
│  █████████████████████ (visible)       │  │ Viewport
│  █████████████████████                 │  │
│  █████████████████████                 │  │
├────────────────────────────────────────┤  │
│  ░░░░░░░░░░░░░░░░░░ (not rendered)     │  ▼
│  ░░░░░░░░░░░░░░░░░░                    │
│  ░░░░░░░░░░░░░░░░░░                    │
└────────────────────────────────────────┘

Only ~20 items rendered at a time
Scroll position triggers render of new items
Memory usage: O(viewport) not O(total)
```

### 7.3 Server-Side Performance

#### 7.3.1 Caching Strategy

| Data Type | Cache Location | TTL | Invalidation |
|-----------|---------------|-----|--------------|
| User Session | Redis | 24 hours | On logout |
| Patient List | Redis | 5 min | On patient CRUD |
| Appointment Calendar | Redis | 1 min | On appointment CRUD |
| Fee Schedule | Redis | 1 hour | On update |
| Reports | Redis | 10 min | On data change |
| Static Assets | CDN/Browser | 1 year | Version hash |

#### 7.3.2 Database Connection Pool

```
┌─────────────────────────────────────────────────┐
│              APPLICATION SERVER                  │
│  ┌───────────────────────────────────────────┐  │
│  │          CONNECTION POOL                   │  │
│  │  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ │  │
│  │  │ C1  │ │ C2  │ │ C3  │ │ C4  │ │ C5  │ │  │
│  │  └──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘ └──┬──┘ │  │
│  │     │       │       │       │       │     │  │
│  └─────┼───────┼───────┼───────┼───────┼─────┘  │
└────────┼───────┼───────┼───────┼───────┼────────┘
         │       │       │       │       │
         └───────┴───────┼───────┴───────┘
                         │
                         ▼
              ┌─────────────────────┐
              │     PostgreSQL      │
              │     Database        │
              └─────────────────────┘

Pool Size: 20-50 connections
Idle Timeout: 30 seconds
Max Lifetime: 30 minutes
```

### 7.4 Bundle Size Optimization

| Asset Type | Target Size | Strategy |
|------------|-------------|----------|
| Initial JS | < 100KB gzip | Code splitting |
| Initial CSS | < 30KB gzip | Critical CSS inline |
| Route Chunks | < 50KB each | Lazy loading |
| Images | < 100KB each | WebP, lazy load |
| Fonts | < 50KB total | Subset, preload |

### 7.5 Performance Monitoring

```
┌─────────────────────────────────────────────────────────────┐
│                  PERFORMANCE MONITORING                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Client Metrics (Real User Monitoring)                       │
│  ├── First Contentful Paint (FCP)                           │
│  ├── Largest Contentful Paint (LCP)                         │
│  ├── First Input Delay (FID)                                │
│  ├── Cumulative Layout Shift (CLS)                          │
│  ├── Time to Interactive (TTI)                              │
│  └── Custom timing marks                                     │
│                                                              │
│  Server Metrics                                              │
│  ├── Response time (p50, p95, p99)                          │
│  ├── Throughput (requests/second)                           │
│  ├── Error rate                                              │
│  ├── Database query time                                     │
│  └── Cache hit ratio                                         │
│                                                              │
│  Alerting                                                    │
│  ├── Response time > 200ms                                   │
│  ├── Error rate > 1%                                         │
│  └── Cache hit ratio < 80%                                   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 8. System Architecture

### 8.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                 │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Web Browser (SPA)                           │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐│  │
│  │  │  React 18+  │  │   Redux     │  │  Service Worker         ││  │
│  │  │  + Vite     │  │   Toolkit   │  │  + IndexedDB            ││  │
│  │  └─────────────┘  └─────────────┘  └─────────────────────────┘│  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTPS / WebSocket
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         SERVER LAYER                                 │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Nginx (Reverse Proxy)                       │  │
│  │           Load Balancing, SSL, Static Files, Gzip              │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                    │                                 │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │              Node.js Application Server                        │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │                 Fastify Framework                        │  │  │
│  │  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌────────────┐ │  │  │
│  │  │  │  REST   │  │ GraphQL │  │  Auth   │  │  WebSocket │ │  │  │
│  │  │  │  API    │  │  API    │  │  JWT    │  │  Server    │ │  │  │
│  │  │  └─────────┘  └─────────┘  └─────────┘  └────────────┘ │  │  │
│  │  └─────────────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                          DATA LAYER                                  │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────┐  │
│  │   PostgreSQL    │  │     Redis       │  │   File Storage      │  │
│  │   (Primary DB)  │  │   (Cache)       │  │   (Documents)       │  │
│  └─────────────────┘  └─────────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

### 8.2 Technology Stack

#### 8.2.1 Frontend Stack

| Component | Technology | Justification |
|-----------|------------|---------------|
| Framework | React 18+ | Virtual DOM, concurrent features, ecosystem |
| Build Tool | Vite | Fast HMR, optimized builds |
| State Management | Redux Toolkit + RTK Query | Caching, optimistic updates |
| Styling | Tailwind CSS | Utility-first, small bundle |
| UI Components | Radix UI + Custom | Accessible, performant |
| Charts | Recharts | Lightweight, React-native |
| Calendar | FullCalendar | Feature-rich, performant |
| Forms | React Hook Form | Minimal re-renders |
| Validation | Zod | Type-safe, fast |
| Offline | Workbox | Service worker management |
| Local DB | Dexie.js (IndexedDB) | Promise-based, fast |

#### 8.2.2 Backend Stack

| Component | Technology | Justification |
|-----------|------------|---------------|
| Runtime | Node.js 20 LTS | Performance, ecosystem |
| Framework | Fastify | Fastest Node.js framework |
| ORM | Prisma | Type-safe, fast queries |
| API Style | REST + GraphQL | Flexibility, efficiency |
| Authentication | JWT + Refresh Tokens | Stateless, secure |
| Validation | Zod | Shared with frontend |
| Background Jobs | BullMQ | Redis-backed, reliable |
| WebSockets | Socket.io | Real-time updates |
| Logging | Pino | Fastest JSON logger |

#### 8.2.3 Database & Infrastructure

| Component | Technology | Justification |
|-----------|------------|---------------|
| Primary DB | PostgreSQL 16 | Reliability, features, performance |
| Cache | Redis 7 | In-memory speed |
| Search | PostgreSQL FTS + pg_trgm | Built-in, fast enough |
| File Storage | Local filesystem + MinIO | S3-compatible, local |
| Web Server | Nginx | Reverse proxy, SSL, compression |
| Process Manager | PM2 | Clustering, monitoring |
| Backup | pg_dump + WAL archiving | Point-in-time recovery |

### 8.3 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CLINIC LOCAL SERVER                               │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                     Docker Host                                │  │
│  │  ┌─────────────────────────────────────────────────────────┐  │  │
│  │  │              docker-compose stack                        │  │  │
│  │  │                                                          │  │  │
│  │  │  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │  │  │
│  │  │  │   Nginx   │  │  App x2   │  │    PostgreSQL     │   │  │  │
│  │  │  │  :80/:443 │  │ :3000     │  │    :5432          │   │  │  │
│  │  │  └───────────┘  └───────────┘  └───────────────────┘   │  │  │
│  │  │                                                          │  │  │
│  │  │  ┌───────────┐  ┌───────────┐  ┌───────────────────┐   │  │  │
│  │  │  │   Redis   │  │  MinIO    │  │    Backup Agent   │   │  │  │
│  │  │  │  :6379    │  │  :9000    │  │    (scheduled)    │   │  │  │
│  │  │  └───────────┘  └───────────┘  └───────────────────┘   │  │  │
│  │  │                                                          │  │  │
│  │  └──────────────────────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  Hardware Requirements:                                              │
│  - CPU: 4+ cores (8 recommended)                                    │
│  - RAM: 16GB minimum (32GB recommended)                             │
│  - Storage: 500GB SSD (1TB recommended)                             │
│  - Network: Gigabit LAN                                             │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 9. Database Design

### 9.1 Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│     CLINIC      │       │      USER       │       │      ROLE       │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id              │       │ id              │       │ id              │
│ name            │       │ clinic_id (FK)  │───────│ name            │
│ address         │       │ role_id (FK)    │       │ permissions     │
│ phone           │       │ email           │       └─────────────────┘
│ settings (JSON) │       │ password_hash   │
└─────────────────┘       │ first_name      │
         │                │ last_name       │
         │                │ is_active       │
         │                └─────────────────┘
         │                         │
         │                         │
         ▼                         ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│    PATIENT      │       │   APPOINTMENT   │       │    PROVIDER     │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id              │◄──────│ patient_id (FK) │       │ id              │
│ clinic_id (FK)  │       │ provider_id(FK) │───────│ user_id (FK)    │
│ patient_number  │       │ clinic_id (FK)  │       │ specialty       │
│ first_name      │       │ start_time      │       │ color           │
│ last_name       │       │ end_time        │       │ schedule (JSON) │
│ date_of_birth   │       │ type            │       └─────────────────┘
│ gender          │       │ status          │
│ phone           │       │ notes           │
│ email           │       │ created_at      │
│ address (JSON)  │       └─────────────────┘
│ emergency_contact│               │
│ medical_history │                │
│ allergies       │                ▼
│ medications     │       ┌─────────────────┐
│ insurance (JSON)│       │    TREATMENT    │
│ created_at      │       ├─────────────────┤
│ updated_at      │       │ id              │
└─────────────────┘       │ appointment_id  │
         │                │ patient_id (FK) │
         │                │ provider_id(FK) │
         │                │ tooth_number    │
         │                │ procedure_id    │
         │                │ status          │
         │                │ notes           │
         │                │ fee             │
         │                │ created_at      │
         │                └─────────────────┘
         │                         │
         ▼                         ▼
┌─────────────────┐       ┌─────────────────┐       ┌─────────────────┐
│  DENTAL_CHART   │       │    INVOICE      │       │    PAYMENT      │
├─────────────────┤       ├─────────────────┤       ├─────────────────┤
│ id              │       │ id              │◄──────│ id              │
│ patient_id (FK) │       │ patient_id (FK) │       │ invoice_id (FK) │
│ tooth_number    │       │ invoice_number  │       │ amount          │
│ condition       │       │ subtotal        │       │ method          │
│ surface         │       │ tax             │       │ reference       │
│ notes           │       │ discount        │       │ status          │
│ recorded_at     │       │ total           │       │ created_at      │
│ recorded_by     │       │ status          │       └─────────────────┘
└─────────────────┘       │ due_date        │
                          │ created_at      │
                          └─────────────────┘

Additional Tables:
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   PROCEDURE     │  │  TREATMENT_PLAN │  │    DOCUMENT     │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ id              │  │ id              │  │ id              │
│ code            │  │ patient_id      │  │ patient_id      │
│ name            │  │ created_by      │  │ type            │
│ category        │  │ status          │  │ file_path       │
│ default_fee     │  │ items (JSON)    │  │ metadata        │
│ duration_mins   │  │ total_estimate  │  │ uploaded_at     │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   INVENTORY     │  │ INVENTORY_TXN   │  │   AUDIT_LOG     │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ id              │  │ id              │  │ id              │
│ name            │  │ item_id         │  │ user_id         │
│ sku             │  │ quantity        │  │ action          │
│ quantity        │  │ type            │  │ entity_type     │
│ min_quantity    │  │ reference       │  │ entity_id       │
│ unit_cost       │  │ created_at      │  │ changes (JSON)  │
│ expiry_date     │  │ created_by      │  │ ip_address      │
│ supplier        │  └─────────────────┘  │ created_at      │
└─────────────────┘                       └─────────────────┘
```

### 9.2 Indexing Strategy

```sql
-- Critical Performance Indexes

-- Patient Search (Most frequent operation)
CREATE INDEX idx_patient_search ON patient
  USING gin(to_tsvector('english', first_name || ' ' || last_name));
CREATE INDEX idx_patient_phone ON patient(phone);
CREATE INDEX idx_patient_number ON patient(patient_number);
CREATE INDEX idx_patient_dob ON patient(date_of_birth);
CREATE INDEX idx_patient_clinic ON patient(clinic_id);

-- Appointment Calendar (Second most frequent)
CREATE INDEX idx_appointment_date_provider ON appointment(start_time, provider_id);
CREATE INDEX idx_appointment_patient ON appointment(patient_id);
CREATE INDEX idx_appointment_status ON appointment(status) WHERE status IN ('scheduled', 'confirmed');
CREATE INDEX idx_appointment_clinic_date ON appointment(clinic_id, start_time);

-- Treatment Records
CREATE INDEX idx_treatment_patient ON treatment(patient_id);
CREATE INDEX idx_treatment_appointment ON treatment(appointment_id);
CREATE INDEX idx_treatment_date ON treatment(created_at);

-- Billing
CREATE INDEX idx_invoice_patient ON invoice(patient_id);
CREATE INDEX idx_invoice_status ON invoice(status) WHERE status IN ('pending', 'partial');
CREATE INDEX idx_invoice_date ON invoice(created_at);
CREATE INDEX idx_payment_invoice ON payment(invoice_id);

-- Audit (for compliance)
CREATE INDEX idx_audit_entity ON audit_log(entity_type, entity_id);
CREATE INDEX idx_audit_user ON audit_log(user_id);
CREATE INDEX idx_audit_date ON audit_log(created_at);
```

### 9.3 Data Partitioning Strategy

```sql
-- Partition large tables by date for performance

-- Appointments partitioned by month
CREATE TABLE appointment (
    id UUID PRIMARY KEY,
    ...
    start_time TIMESTAMP NOT NULL
) PARTITION BY RANGE (start_time);

CREATE TABLE appointment_2024_01 PARTITION OF appointment
    FOR VALUES FROM ('2024-01-01') TO ('2024-02-01');
-- Additional partitions created automatically

-- Audit logs partitioned by month (high volume)
CREATE TABLE audit_log (
    id UUID PRIMARY KEY,
    ...
    created_at TIMESTAMP NOT NULL
) PARTITION BY RANGE (created_at);

-- Benefits:
-- 1. Faster queries on recent data
-- 2. Easy archival of old data
-- 3. Improved vacuum performance
```

---

## 10. API Specifications

### 10.1 REST API Endpoints

#### 10.1.1 Authentication

```
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
POST   /api/v1/auth/forgot-password
POST   /api/v1/auth/reset-password
GET    /api/v1/auth/me
```

#### 10.1.2 Patients

```
GET    /api/v1/patients                 # List patients (paginated)
GET    /api/v1/patients/search          # Quick search
GET    /api/v1/patients/:id             # Get patient details
POST   /api/v1/patients                 # Create patient
PUT    /api/v1/patients/:id             # Update patient
DELETE /api/v1/patients/:id             # Soft delete patient
GET    /api/v1/patients/:id/appointments
GET    /api/v1/patients/:id/treatments
GET    /api/v1/patients/:id/invoices
GET    /api/v1/patients/:id/documents
GET    /api/v1/patients/:id/chart
```

#### 10.1.3 Appointments

```
GET    /api/v1/appointments             # List appointments
GET    /api/v1/appointments/calendar    # Calendar view data
GET    /api/v1/appointments/:id         # Get appointment details
POST   /api/v1/appointments             # Create appointment
PUT    /api/v1/appointments/:id         # Update appointment
DELETE /api/v1/appointments/:id         # Cancel appointment
POST   /api/v1/appointments/:id/check-in
POST   /api/v1/appointments/:id/check-out
POST   /api/v1/appointments/:id/no-show
```

#### 10.1.4 Treatments

```
GET    /api/v1/treatments               # List treatments
GET    /api/v1/treatments/:id           # Get treatment details
POST   /api/v1/treatments               # Create treatment
PUT    /api/v1/treatments/:id           # Update treatment
DELETE /api/v1/treatments/:id           # Delete treatment
GET    /api/v1/treatment-plans          # List treatment plans
POST   /api/v1/treatment-plans          # Create treatment plan
```

#### 10.1.5 Billing

```
GET    /api/v1/invoices                 # List invoices
GET    /api/v1/invoices/:id             # Get invoice details
POST   /api/v1/invoices                 # Create invoice
PUT    /api/v1/invoices/:id             # Update invoice
POST   /api/v1/invoices/:id/payments    # Add payment
GET    /api/v1/payments                 # List payments
```

#### 10.1.6 Reports

```
GET    /api/v1/reports/daily-summary
GET    /api/v1/reports/appointments
GET    /api/v1/reports/revenue
GET    /api/v1/reports/procedures
GET    /api/v1/reports/patients
GET    /api/v1/reports/aging
```

### 10.2 API Response Format

```json
// Success Response
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}

// Error Response
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      { "field": "email", "message": "Invalid email format" }
    ]
  }
}
```

### 10.3 GraphQL Schema (Partial)

```graphql
type Query {
  # Patients
  patient(id: ID!): Patient
  patients(filter: PatientFilter, pagination: Pagination): PatientConnection!
  searchPatients(query: String!, limit: Int): [Patient!]!

  # Appointments
  appointment(id: ID!): Appointment
  appointments(filter: AppointmentFilter): [Appointment!]!
  calendarAppointments(startDate: Date!, endDate: Date!, providerIds: [ID!]): [Appointment!]!

  # Dashboard
  dashboardStats: DashboardStats!
}

type Mutation {
  # Patients
  createPatient(input: CreatePatientInput!): Patient!
  updatePatient(id: ID!, input: UpdatePatientInput!): Patient!

  # Appointments
  createAppointment(input: CreateAppointmentInput!): Appointment!
  updateAppointment(id: ID!, input: UpdateAppointmentInput!): Appointment!
  checkInAppointment(id: ID!): Appointment!

  # Treatments
  createTreatment(input: CreateTreatmentInput!): Treatment!
}

type Subscription {
  appointmentUpdated(providerId: ID): Appointment!
  newPatientCheckedIn: Appointment!
}

type Patient {
  id: ID!
  patientNumber: String!
  firstName: String!
  lastName: String!
  fullName: String!
  dateOfBirth: Date!
  age: Int!
  phone: String!
  email: String
  appointments(limit: Int): [Appointment!]!
  treatments(limit: Int): [Treatment!]!
  balance: Decimal!
  lastVisit: DateTime
}

type Appointment {
  id: ID!
  patient: Patient!
  provider: Provider!
  startTime: DateTime!
  endTime: DateTime!
  type: AppointmentType!
  status: AppointmentStatus!
  notes: String
  treatments: [Treatment!]!
}
```

### 10.4 WebSocket Events

```javascript
// Real-time events for live updates

// Server -> Client Events
{
  "event": "appointment.created",
  "data": { "appointment": {...} }
}

{
  "event": "appointment.updated",
  "data": { "appointment": {...}, "changes": ["status", "time"] }
}

{
  "event": "patient.checkedIn",
  "data": { "appointment": {...}, "patient": {...} }
}

{
  "event": "schedule.blocked",
  "data": { "providerId": "...", "startTime": "...", "endTime": "..." }
}

// Client -> Server Events
{
  "event": "subscribe",
  "data": { "channels": ["appointments", "schedule"] }
}

{
  "event": "unsubscribe",
  "data": { "channels": ["schedule"] }
}
```

---

## 11. User Interface Requirements

### 11.1 Design Principles

1. **Speed First:** Every interaction must feel instant
2. **Clarity:** Information hierarchy must be immediately clear
3. **Efficiency:** Minimize clicks/keystrokes for common tasks
4. **Consistency:** Same patterns throughout the application
5. **Accessibility:** WCAG 2.1 AA compliance

### 11.2 Key Screens

#### 11.2.1 Dashboard

```
┌─────────────────────────────────────────────────────────────────────────┐
│  DentaFast                    🔍 Quick Search          👤 Dr. Smith ▼   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐   │
│  │  Today's     │ │  Checked In  │ │  Pending     │ │  Revenue     │   │
│  │  Appointments│ │              │ │  Payments    │ │  Today       │   │
│  │     24       │ │      3       │ │    $2,450    │ │   $8,320     │   │
│  │  ↑ 2 vs avg  │ │              │ │              │ │   ↑ 12%      │   │
│  └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────┐ ┌────────────────────────────────┐ │
│  │  Upcoming Appointments          │ │  Recent Activity               │ │
│  │  ───────────────────────────    │ │  ─────────────────────────     │ │
│  │  9:00  John Smith    Cleaning   │ │  • Payment received - $150     │ │
│  │  9:30  Jane Doe      Crown      │ │  • Sarah checked in           │ │
│  │  10:00 Bob Johnson   Exam       │ │  • New patient registered     │ │
│  │  10:30 Mary Wilson   Filling    │ │  • Invoice #1234 created      │ │
│  │  [View Full Schedule]           │ │  [View All Activity]          │ │
│  └─────────────────────────────────┘ └────────────────────────────────┘ │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────────┐│
│  │  Quick Actions                                                       ││
│  │  [+ New Patient]  [+ New Appointment]  [+ New Invoice]  [Check In]  ││
│  └─────────────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────────────┘
```

#### 11.2.2 Appointment Calendar

```
┌─────────────────────────────────────────────────────────────────────────┐
│  Schedule                           ◀ Jan 15, 2026 ▶    Day Week Month  │
├─────────────────────────────────────────────────────────────────────────┤
│  Filter: [All Providers ▼]  [All Types ▼]           [+ New Appointment] │
├──────────┬───────────────────┬───────────────────┬──────────────────────┤
│          │ Dr. Smith         │ Dr. Johnson       │ Hygienist Maria      │
├──────────┼───────────────────┼───────────────────┼──────────────────────┤
│  8:00 AM │                   │                   │                      │
├──────────┼───────────────────┼───────────────────┼──────────────────────┤
│  8:30 AM │ ██████████████████│                   │ ██████████████████   │
│          │ John Smith        │                   │ Lisa Brown           │
│          │ Cleaning          │                   │ Cleaning             │
├──────────┼───────────────────┼───────────────────┼──────────────────────┤
│  9:00 AM │ ██████████████████│ ██████████████████│                      │
│          │ (continued)       │ Bob Wilson        │                      │
│          │                   │ Root Canal        │                      │
├──────────┼───────────────────┼───────────────────┼──────────────────────┤
│  9:30 AM │                   │ ██████████████████│ ██████████████████   │
│          │                   │ (continued)       │ Mike Davis           │
│          │                   │                   │ Exam                 │
├──────────┼───────────────────┼───────────────────┼──────────────────────┤
│  10:00AM │ 🟢 AVAILABLE      │ ██████████████████│                      │
│          │ Click to book     │ (continued)       │                      │
└──────────┴───────────────────┴───────────────────┴──────────────────────┘

Legend: ██ Scheduled  🟡 In Progress  ✓ Completed  ✗ No-Show  ▒ Blocked
```

#### 11.2.3 Patient Profile

```
┌─────────────────────────────────────────────────────────────────────────┐
│  ← Back to Patients                                                      │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌────────┐                                                              │
│  │  📷    │  John Smith                            [Edit] [More ▼]      │
│  │        │  Patient #: P-10234                                          │
│  └────────┘  DOB: Jan 15, 1985 (41 years)                               │
│              Phone: (555) 123-4567                                       │
│              Email: john.smith@email.com                                 │
│              ⚠️ Allergies: Penicillin                                    │
│                                                                          │
├────────────────────────────────────────────────────────────────────────┤
│  [Overview] [Appointments] [Treatments] [Chart] [Documents] [Billing]   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌────────────────────────────┐  ┌────────────────────────────────────┐ │
│  │  Dental Chart              │  │  Treatment History                 │ │
│  │   ┌─┬─┬─┬─┬─┬─┬─┬─┐       │  │  ─────────────────────────────     │ │
│  │   │1│2│3│4│5│6│7│8│       │  │  Jan 10 - Cleaning (Dr. Smith)     │ │
│  │   ├─┼─┼─┼─┼─┼─┼─┼─┤       │  │  Dec 15 - Filling #14 (Dr. Smith)  │ │
│  │   │●│ │●│ │ │ │ │ │       │  │  Nov 20 - Exam (Dr. Johnson)       │ │
│  │   └─┴─┴─┴─┴─┴─┴─┴─┘       │  │  Oct 05 - Crown #19 (Dr. Smith)    │ │
│  │        Upper               │  │                                     │ │
│  │   ┌─┬─┬─┬─┬─┬─┬─┬─┐       │  │  [View All]                        │ │
│  │   │ │ │ │ │ │●│ │ │       │  └────────────────────────────────────┘ │
│  │   ├─┼─┼─┼─┼─┼─┼─┼─┤       │                                         │
│  │   │32│31│30│...   │       │  ┌────────────────────────────────────┐ │
│  │   └─┴─┴─┴─┴─┴─┴─┴─┘       │  │  Account Balance                   │ │
│  │        Lower               │  │  ─────────────────────────────     │ │
│  │                            │  │  Outstanding:  $450.00              │ │
│  │  ● Existing  ○ Planned     │  │  Last Payment: $150 (Jan 10)       │ │
│  └────────────────────────────┘  │  [Make Payment] [View Statement]   │ │
│                                  └────────────────────────────────────┘ │
│                                                                          │
│  [+ New Appointment]  [+ New Treatment]  [+ New Invoice]                │
└─────────────────────────────────────────────────────────────────────────┘
```

### 11.3 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+K` | Global search |
| `Ctrl+N` | New patient |
| `Ctrl+A` | New appointment |
| `Ctrl+/` | Show all shortcuts |
| `Esc` | Close modal/cancel |
| `Enter` | Confirm/submit |
| `Tab` | Next field |
| `↑/↓` | Navigate lists |

### 11.4 Responsive Design Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Desktop | 1200px+ | Full sidebar, multi-column |
| Laptop | 992px-1199px | Collapsible sidebar |
| Tablet | 768px-991px | Top navigation, single column |
| Mobile | <768px | Bottom navigation, stacked |

---

## 12. Security Requirements

### 12.1 Authentication & Authorization

| Requirement | Implementation |
|-------------|----------------|
| Authentication | JWT with refresh tokens |
| Session Duration | 8 hours active, 24 hours max |
| Password Policy | Min 8 chars, complexity required |
| MFA | Optional TOTP (Google Authenticator) |
| Failed Login | Lock after 5 attempts, 15 min cooldown |
| Role-Based Access | Granular permissions per role |

### 12.2 Data Protection

| Requirement | Implementation |
|-------------|----------------|
| Encryption at Rest | AES-256 for database |
| Encryption in Transit | TLS 1.3 |
| PII Handling | Encrypted fields for sensitive data |
| Backup Encryption | GPG encrypted backups |
| Key Management | Rotate keys every 90 days |

### 12.3 Audit & Compliance

| Requirement | Implementation |
|-------------|----------------|
| Audit Logging | All data access/changes logged |
| Log Retention | 7 years minimum |
| Access Reviews | Quarterly access review reports |
| Data Export | Patient data export on request |
| Data Deletion | Soft delete with 30-day purge |

### 12.4 Network Security

```
┌─────────────────────────────────────────────────────────────────┐
│                    NETWORK SECURITY LAYERS                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Layer 1: Firewall                                              │
│  ├── Allow only ports 80, 443                                   │
│  ├── Block all inbound except local network                     │
│  └── Rate limiting: 100 req/min per IP                          │
│                                                                  │
│  Layer 2: Nginx                                                 │
│  ├── SSL termination                                            │
│  ├── Request filtering                                          │
│  ├── DDoS protection                                            │
│  └── Security headers (HSTS, CSP, etc.)                         │
│                                                                  │
│  Layer 3: Application                                           │
│  ├── Input validation                                           │
│  ├── SQL injection prevention (parameterized queries)           │
│  ├── XSS prevention (output encoding)                           │
│  ├── CSRF tokens                                                │
│  └── Rate limiting per user                                     │
│                                                                  │
│  Layer 4: Database                                              │
│  ├── Principle of least privilege                               │
│  ├── No direct external access                                  │
│  └── Encrypted connections                                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 13. Integration Requirements

### 13.1 External Systems

| System | Integration Type | Priority |
|--------|------------------|----------|
| X-Ray Machines | DICOM import | P2 |
| Payment Terminals | POS API | P2 |
| SMS Gateway | REST API (Twilio) | P1 |
| Email Service | SMTP / SendGrid | P1 |
| Accounting Software | Export (CSV/QB) | P2 |
| Insurance Portals | Manual / Future API | P3 |

### 13.2 Import/Export

| Data Type | Import Format | Export Format |
|-----------|---------------|---------------|
| Patients | CSV, Excel | CSV, Excel, PDF |
| Appointments | iCal | CSV, iCal |
| Treatments | CSV | CSV, PDF |
| Financial | CSV | CSV, Excel, PDF, QuickBooks |
| Full Backup | SQL | SQL, encrypted archive |

### 13.3 API for Third-Party

```
┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL API ACCESS                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Authentication: API Key + Secret (HMAC signed requests)        │
│                                                                  │
│  Rate Limits:                                                   │
│  ├── 1000 requests/hour per key                                 │
│  └── Burst: 100 requests/minute                                 │
│                                                                  │
│  Available Endpoints:                                           │
│  ├── GET  /api/external/v1/patients                             │
│  ├── GET  /api/external/v1/appointments                         │
│  ├── POST /api/external/v1/appointments                         │
│  └── GET  /api/external/v1/availability                         │
│                                                                  │
│  Webhooks:                                                      │
│  ├── appointment.created                                        │
│  ├── appointment.updated                                        │
│  ├── patient.created                                            │
│  └── payment.received                                           │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 14. Deployment Strategy

### 14.1 Installation Process

```
┌─────────────────────────────────────────────────────────────────┐
│                    INSTALLATION STEPS                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Hardware Setup                                              │
│     ├── Verify server meets requirements                        │
│     ├── Install Ubuntu Server 22.04 LTS                         │
│     ├── Configure static IP on local network                    │
│     └── Setup UPS and automatic shutdown                        │
│                                                                  │
│  2. Software Installation                                       │
│     ├── Install Docker and Docker Compose                       │
│     ├── Pull DentaFast Docker images                            │
│     ├── Run installation script                                 │
│     └── Configure SSL certificate                               │
│                                                                  │
│  3. Initial Configuration                                       │
│     ├── Create admin account                                    │
│     ├── Configure clinic information                            │
│     ├── Setup providers and staff                               │
│     ├── Import fee schedule                                     │
│     └── Configure backup schedule                               │
│                                                                  │
│  4. Data Migration (if applicable)                              │
│     ├── Export data from old system                             │
│     ├── Run migration scripts                                   │
│     ├── Verify data integrity                                   │
│     └── Parallel run for 1 week                                 │
│                                                                  │
│  5. Go Live                                                     │
│     ├── Staff training                                          │
│     ├── Switch to production                                    │
│     └── Monitor for issues                                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 14.2 Backup Strategy

```
┌─────────────────────────────────────────────────────────────────┐
│                      BACKUP STRATEGY                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Automated Backups:                                             │
│  ├── Database: Every 4 hours                                    │
│  ├── Files: Daily                                               │
│  ├── Full System: Weekly                                        │
│  └── WAL Archiving: Continuous                                  │
│                                                                  │
│  Retention:                                                     │
│  ├── Hourly backups: 24 hours                                   │
│  ├── Daily backups: 30 days                                     │
│  ├── Weekly backups: 52 weeks                                   │
│  └── Monthly backups: 7 years                                   │
│                                                                  │
│  Storage Locations:                                             │
│  ├── Primary: Local server (fast restore)                       │
│  ├── Secondary: External drive (daily sync)                     │
│  └── Tertiary: Cloud storage (encrypted, optional)              │
│                                                                  │
│  Recovery Testing:                                              │
│  └── Monthly automated restore test                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 14.3 Update Process

```
┌─────────────────────────────────────────────────────────────────┐
│                      UPDATE PROCESS                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. Notification                                                │
│     └── Admin notified of available update                      │
│                                                                  │
│  2. Pre-Update                                                  │
│     ├── Automatic backup triggered                              │
│     ├── Update downloaded in background                         │
│     └── Compatibility check                                     │
│                                                                  │
│  3. Update Execution (after hours)                              │
│     ├── Stop application containers                             │
│     ├── Run database migrations                                 │
│     ├── Update application containers                           │
│     └── Start application                                       │
│                                                                  │
│  4. Post-Update                                                 │
│     ├── Automated health checks                                 │
│     ├── Admin notification of success/failure                   │
│     └── Automatic rollback if critical failure                  │
│                                                                  │
│  Typical Downtime: 2-5 minutes                                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 15. Success Metrics

### 15.1 Performance KPIs

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 500ms | Real User Monitoring |
| API Response Time (p95) | < 100ms | Server logs |
| Search Response Time | < 30ms | Server logs |
| Uptime | 99.9% | Health checks |
| Error Rate | < 0.1% | Error tracking |

### 15.2 Business KPIs

| Metric | Target | Measurement |
|--------|--------|-------------|
| Patient Check-in Time | < 2 minutes | Workflow timing |
| Appointment Booking Time | < 30 seconds | User analytics |
| Daily Appointments | +25% capacity | Appointment data |
| No-Show Rate | < 10% | Appointment data |
| Billing Errors | < 1% | Invoice corrections |
| Staff Training Time | < 4 hours | Training records |

### 15.3 User Satisfaction

| Metric | Target | Measurement |
|--------|--------|-------------|
| System Usability Scale (SUS) | > 80 | User surveys |
| Task Completion Rate | > 95% | User testing |
| Error Recovery Rate | > 90% | User testing |
| User Satisfaction Score | > 4.5/5 | Feedback surveys |

---

## 16. Appendix

### 16.1 Glossary

| Term | Definition |
|------|------------|
| CDT Code | Current Dental Terminology - standardized procedure codes |
| DICOM | Digital Imaging and Communications in Medicine |
| EOB | Explanation of Benefits from insurance |
| FCP | First Contentful Paint - performance metric |
| LCP | Largest Contentful Paint - performance metric |
| ORM | Object-Relational Mapping |
| PWA | Progressive Web Application |
| RPO | Recovery Point Objective |
| RTO | Recovery Time Objective |
| SPA | Single Page Application |
| TTI | Time to Interactive - performance metric |

### 16.2 Dental Terminology

| Term | Definition |
|------|------------|
| Periodontal | Related to gums and supporting structures |
| Prophylaxis | Preventive cleaning |
| Restoration | Filling or repair of tooth structure |
| Endodontic | Root canal related |
| Prosthodontic | Crowns, bridges, dentures |
| Orthodontic | Teeth alignment and braces |

### 16.3 Sample Data Volumes

| Entity | Estimated Volume (5 years) |
|--------|----------------------------|
| Patients | 5,000 - 15,000 |
| Appointments | 50,000 - 150,000 |
| Treatments | 100,000 - 300,000 |
| Invoices | 50,000 - 150,000 |
| Payments | 75,000 - 200,000 |
| Documents | 10,000 - 50,000 |
| Audit Logs | 1,000,000+ |

### 16.4 Hardware Recommendations

#### Minimum Configuration
- CPU: Intel i5 / AMD Ryzen 5 (4 cores)
- RAM: 16GB DDR4
- Storage: 500GB NVMe SSD
- Network: Gigabit Ethernet
- UPS: 30 minute battery backup

#### Recommended Configuration
- CPU: Intel i7 / AMD Ryzen 7 (8 cores)
- RAM: 32GB DDR4
- Storage: 1TB NVMe SSD + 2TB HDD backup
- Network: Gigabit Ethernet
- UPS: 60 minute battery backup
- Secondary server for redundancy (optional)

### 16.5 Compliance Considerations

- **HIPAA (if in US):** Patient data handling, access controls, audit trails
- **Local Privacy Laws:** Data retention, patient consent, right to access
- **PCI DSS (if processing cards):** Payment card data security
- **Data Backup Laws:** Retention requirements for medical records

---

## Document History

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Jan 2026 | Initial | Initial draft |

---

*This PRD is a living document and will be updated as requirements evolve.*
