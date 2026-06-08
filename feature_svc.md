# SVC Project Features and Workflow Summary

## Overview

The Service Center Hub (SVC) is a web application built using Next.js, React, Tailwind CSS, and Prisma (with a PostgreSQL database). It is designed to manage product repair tickets, logistics, and vendor tracking across multiple roles.

## Core Roles & Features

### 1. Customer Service (CS)
* **Path**: `/cs`
* **Features**:
  * Create new repair tickets for customers.
  * Search and filter existing tickets.
  * View detailed ticket information and statuses.
  * Print customer receipts.
* **Relevant Statuses**: `INITIATED`, `QUOTATION_PENDING`.

### 2. Logistics (GR)
* **Path**: `/gr`
* **Features**:
  * Manage internal and external movements of the product.
  * View dashboards for Pending Receipts, To Dispatch (DC), and To Dispatch (Vendor).
  * Receive items from CS or from return channels.
  * Dispatch items directly to the Vendor (`DIRECT_VENDOR`) or via the Distribution Center (`via_DC`).
  * Close tickets once the customer successfully picks up their repaired item.
* **Relevant Statuses**: `INITIATED`, `GR_RECEIVED`, `RETURN_TO_BRANCH`, `READY_FOR_PICKUP`.

### 3. Vendor
* **Path**: `/vendor`
* **Features**:
  * View and accept repair jobs assigned to them.
  * Confirm receipt of items sent by GR.
  * Submit repair quotations detailing parts and labor costs.
  * Start and complete repairs upon quotation approval.
* **Relevant Statuses**: `IN_TRANSIT_TO_VENDOR`, `VENDOR_RECEIVED`, `QUOTATION_PENDING`, `APPROVED`, `REPAIR_IN_PROGRESS`, `RETURN_TO_BRANCH`.

### 4. Admin Dashboard
* **Path**: `/dashboard`
* **Features**:
  * Provide an overview of system-wide metrics.
  * Perform TAT (Turnaround Time) analysis.
  * Manage system settings and configurations.

---

## Standard Repair Workflow Steps

1. **Initiation**: 
   * A CS representative records the customer issue and creates a new repair ticket. 
   * **Status**: `INITIATED`
2. **Internal Logistics Handover**: 
   * Logistics (GR) receives the physical item from the CS branch.
   * **Status**: `GR_RECEIVED`
3. **Dispatch**: 
   * GR dispatches the item for repair. This can be routed either to a Distribution Center (DC) or directly to a localized Vendor.
   * **Status**: `IN_TRANSIT_TO_DC` or `IN_TRANSIT_TO_VENDOR`
4. **Vendor Reception & Quotation**:
   * The Vendor receives the assigned unit.
   * **Status**: `VENDOR_RECEIVED`
   * Vendor inspects the item and submits a cost quotation for parts and labor.
   * **Status**: `QUOTATION_PENDING`
5. **Approval**: 
   * The Customer (via CS) approves the quotation for the repair.
   * **Status**: `APPROVED`
6. **Repair Execution**: 
   * The Vendor proceeds with the repair work.
   * **Status**: `REPAIR_IN_PROGRESS`
7. **Return to Branch**: 
   * Upon completion, the Vendor sends the item back to the originating branch.
   * **Status**: `RETURN_TO_BRANCH`
8. **Customer Notification & Pickup**: 
   * GR receives the repaired item and marks it as ready for pickup.
   * **Status**: `READY_FOR_PICKUP`
   * Once the customer arrives and takes the item, the ticket is completed.
   * **Status**: `CLOSED`
