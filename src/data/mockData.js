// Mock data — stands in for a real API in this milestone build.

export const USERS = [
  {
    id: 'u1',
    name: 'Hamza Iqbal',
    email: 'admin@coderoom.dev',
    password: 'admin123',
    role: 'Admin',
    title: 'Operations Lead',
    avatarSeed: 'HI',
  },
  {
    id: 'u2',
    name: 'Ayesha Noor',
    email: 'agent@coderoom.dev',
    password: 'agent123',
    role: 'Agent',
    title: 'Sales Agent',
    avatarSeed: 'AN',
  },
]

export const STAGES = ['New', 'Contacted', 'Proposal', 'Negotiation', 'Won', 'Lost']

export const CUSTOMERS = [
  { id: 1, name: 'Zainab Traders', contact: 'zainab.malik@ztraders.pk', company: 'Zainab Traders', stage: 'Won', value: 4200, owner: 'Ayesha Noor', lastActivity: '2026-08-02', source: 'Referral' },
  { id: 2, name: 'Blue Ridge Motors', contact: 'ops@blueridge.co.uk', company: 'Blue Ridge Motors', stage: 'Negotiation', value: 8600, owner: 'Ayesha Noor', lastActivity: '2026-08-05', source: 'Facebook Group' },
  { id: 3, name: 'Askari Textiles', contact: 'procurement@askari.com', company: 'Askari Textiles', stage: 'Proposal', value: 3100, owner: 'Hamza Iqbal', lastActivity: '2026-08-06', source: 'Cold Outreach' },
  { id: 4, name: 'North Star Logistics', contact: 'hello@northstar.io', company: 'North Star Logistics', stage: 'Contacted', value: 5400, owner: 'Ayesha Noor', lastActivity: '2026-08-01', source: 'Website' },
  { id: 5, name: 'Cedar & Co.', contact: 'info@cedarco.com', company: 'Cedar & Co.', stage: 'New', value: 1800, owner: 'Hamza Iqbal', lastActivity: '2026-08-07', source: 'Upwork' },
  { id: 6, name: 'Fatima Apparel', contact: 'fatima@fatimaapparel.pk', company: 'Fatima Apparel', stage: 'Won', value: 6200, owner: 'Ayesha Noor', lastActivity: '2026-07-29', source: 'Referral' },
  { id: 7, name: 'Riverside Autos', contact: 'sales@riversideautos.uk', company: 'Riverside Autos', stage: 'Lost', value: 2600, owner: 'Hamza Iqbal', lastActivity: '2026-07-22', source: 'Facebook Group' },
  { id: 8, name: 'Meridian Freight', contact: 'contact@meridianfreight.com', company: 'Meridian Freight', stage: 'Negotiation', value: 9400, owner: 'Ayesha Noor', lastActivity: '2026-08-04', source: 'Website' },
  { id: 9, name: 'Orbit Digital', contact: 'team@orbitdigital.co', company: 'Orbit Digital', stage: 'Proposal', value: 4700, owner: 'Hamza Iqbal', lastActivity: '2026-08-03', source: 'Cold Outreach' },
  { id: 10, name: 'Haveli Interiors', contact: 'design@haveli.pk', company: 'Haveli Interiors', stage: 'New', value: 2100, owner: 'Ayesha Noor', lastActivity: '2026-08-07', source: 'Fiverr' },
  { id: 11, name: 'Silverline Exports', contact: 'export@silverline.pk', company: 'Silverline Exports', stage: 'Contacted', value: 7300, owner: 'Hamza Iqbal', lastActivity: '2026-07-31', source: 'Referral' },
  { id: 12, name: 'Highfield Motors', contact: 'info@highfieldmotors.uk', company: 'Highfield Motors', stage: 'Won', value: 11200, owner: 'Ayesha Noor', lastActivity: '2026-07-27', source: 'Facebook Group' },
]

export const REVENUE_TREND = [
  { month: 'Feb', revenue: 18200, target: 20000 },
  { month: 'Mar', revenue: 21400, target: 20000 },
  { month: 'Apr', revenue: 19800, target: 22000 },
  { month: 'May', revenue: 24600, target: 22000 },
  { month: 'Jun', revenue: 27200, target: 25000 },
  { month: 'Jul', revenue: 26100, target: 25000 },
  { month: 'Aug', revenue: 29800, target: 27000 },
]

export const SOURCE_BREAKDOWN = [
  { name: 'Referral', value: 28 },
  { name: 'Website', value: 22 },
  { name: 'Facebook Group', value: 18 },
  { name: 'Cold Outreach', value: 16 },
  { name: 'Freelance Platforms', value: 16 },
]

export const NOTIFICATIONS = [
  { id: 'n1', title: 'Deal moved to Negotiation', body: 'Meridian Freight — $9,400 deal advanced a stage.', time: '12m ago', read: false, type: 'deal' },
  { id: 'n2', title: 'New lead assigned', body: 'Cedar & Co. was assigned to Hamza Iqbal.', time: '1h ago', read: false, type: 'lead' },
  { id: 'n3', title: 'Follow-up due', body: 'Askari Textiles proposal follow-up is due today.', time: '3h ago', read: false, type: 'reminder' },
  { id: 'n4', title: 'Deal won', body: 'Highfield Motors closed at $11,200.', time: 'Yesterday', read: true, type: 'deal' },
  { id: 'n5', title: 'Weekly report ready', body: 'The Week 32 pipeline report has been generated.', time: '2 days ago', read: true, type: 'report' },
]

export const STAGE_COLORS = {
  New: '#5B5FEF',
  Contacted: '#3E4863',
  Proposal: '#F2A93B',
  Negotiation: '#F2A93B',
  Won: '#34D399',
  Lost: '#F16565',
}
