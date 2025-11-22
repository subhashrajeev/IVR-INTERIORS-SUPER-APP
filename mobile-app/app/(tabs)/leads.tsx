/**
 * Leads Tab - Quick access to leads list
 * Redirects to the full leads module
 */

import { Redirect } from 'expo-router';

export default function LeadsTab() {
  return <Redirect href="/leads" />;
}
