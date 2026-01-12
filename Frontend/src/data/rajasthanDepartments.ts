/**
 * Mizoram Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface JammuAndKashmirDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Mizoram)
export type DepartmentSection = JammuAndKashmirDepartmentSection;

export const jammuAndKashmirDepartments: JammuAndKashmirDepartmentSection[] = [
  {
    category: 'RTI Mizoram General Administration Department',
    items: [
      'RTI Mizoram General Administration Department',
      'RTI Mizoram Home Department',
      'RTI Mizoram Police Department',
      'RTI Mizoram Law & Judicial Department',
      'RTI Mizoram Revenue Department',
      'RTI Mizoram Election Department',
    ]},
  {
    category: 'RTI Mizoram Finance Department',
    items: [
      'RTI Mizoram Finance Department',
      'RTI Mizoram Rural Development Department',
      'RTI Mizoram Revenue Department',
      'RTI Mizoram Taxation Department',
      'RTI Mizoram Registration & Stamps Department',
    ]},
  {
    category: 'RTI Mizoram Rural Development Department',
    items: [
      'RTI Mizoram School Education Department',
      'RTI Mizoram Higher & Technical Education Department',
      'RTI Mizoram Sports & Youth Services Department',
    ]},
  {
    category: 'RTI Mizoram Health & Medical Services',
    items: [
      'RTI Mizoram Health & Family Welfare Department',
    ]},
  {
    category: 'RTI Mizoram Infrastructure & Development',
    items: [
      'RTI Mizoram Public Works Department',
      'RTI Mizoram Transport Department',
      'RTI Mizoram Rural Development Department',
    ]},
  {
    category: 'RTI Mizoram Agriculture & Rural Economy',
    items: [
      'RTI Mizoram Horticulture Department',
      'RTI Mizoram Animal Husbandry & Veterinary Department',
    ]},
  {
    category: 'RTI Mizoram Industries, Commerce & Tourism',
    items: [
      'RTI Mizoram Tourism Department',
    ]},
  {
    category: 'RTI Mizoram Environment & Forest',
    items: [
      'RTI Mizoram Environment, Forest & Climate Change Department',
    ]},
  {
    category: 'RTI Mizoram Social Welfare & Employment',
    items: [
      'RTI Mizoram Social Welfare Department',
      'RTI Mizoram Tribal Affairs Department',
    ]},
  {
    category: 'RTI Mizoram Information Technology & Culture',
    items: [
      'RTI Mizoram Information & Communication Technology Department',
      'RTI Mizoram Information & Public Relations Department',
    ]}];

// Export for Rajasthan (using Mizoram structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

