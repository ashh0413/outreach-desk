import historical from './leads.json';
import fresh from './fresh-leads.json';
import next from './next-leads.json';
import wide from './wide-leads.json';
import worldwide from './worldwide-leads.json';
import goa from './goa-leads.json';
import muse from './muse-leads.json';
import museB from './muse-leads-2026-12-17b.json';
import museC from './muse-leads-2026-12-17c.json';
import internships from './internships-2026-12-21.json';
import { prepareLead } from './prepare-lead';
import type { Lead } from './lead-types';

// Server callers only. The postal address is passed only to authenticated previews.
export function getLeads():Lead[] {
 return [...historical,...fresh,...next,...wide,...worldwide,...goa,...muse,...museB,...museC,...internships].map(lead=>prepareLead(lead,process.env.OUTREACH_POSTAL_ADDRESS));
}
