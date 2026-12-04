# Document webhook delivery and retry behavior

## Purpose

Define reliable handling of event delivery failures.

## Recommended workflow

Use event identifiers, bounded retries, backoff, delivery logs and a manual replay process.

## Acceptance checks

Duplicate delivery does not create duplicate business records.

## Ownership and review

The relevant ClimateAI product or sustainability-data owner should review this procedure before it is adopted. Record exceptions, decisions and changes alongside the relevant reporting period.

## Scope

This document describes an operational recommendation. It does not claim that the current application already implements every control described here.
