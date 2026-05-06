# FINAL 11 FIXES - From Latest Screenshots

## Issue 1: Active Port Calls Navigation
- Problem: All "View" buttons go to same vessel
- Fix: Pass correct vessel state to navigation

## Issue 2: Vessel Name Missing
- Problem: Vessel name not showing on detail page
- Fix: Display vessel name from state properly

## Issue 3: All Mail Tab Empty
- Problem: Shows count "15" but no emails displayed
- Fix: Populate emails in All Mail tab

## Issue 4: Personal Details Location
- Problem: Personal Details as main tab (wrong)
- Fix: Move to left sidebar under PERSONNEL section

## Issue 5: Unread Email Gap
- Problem: Too much space between blue line and email
- Fix: Remove padding/margin gap, align flush left

## Issue 6: New Email Button
- Problem: Not working
- Fix: Implement proper modal/navigation

## Issue 7: Email Detail Sidebar
- Problem: Right "Vessel Info" sidebar showing
- Fix: Remove right sidebar to match screenshot

## Issue 8: Voyage Complete Status
- Problem: Active vessels showing "Voyage Completed"
- Fix: Don't show completed status for active vessels

## Issue 9: Mark Port Call Complete
- Problem: Button doesn't complete lifecycle
- Fix: Implement actual completion logic

## Issue 10: Classification Mix
- Problem: Need different classification states
- Fix: Add emails with: vessel+no PC, no vessel at all

## Issue 11: Vessel Email Subjects
- Problem: Email subjects don't match vessel
- Fix: Generate vessel-specific email content

TOTAL: 11 NEW FIXES
STATUS: Starting implementation...
