export interface IndianStateInfo {
  name: string;
  code: string;
  type: 'STATE' | 'UT';
  zone: 'NORTH' | 'SOUTH' | 'EAST' | 'WEST' | 'CENTRAL' | 'NORTH_EAST';
  rpo: string;
  capital: string;
}

export const INDIAN_STATES_DATA: IndianStateInfo[] = [
  // 28 States
  { name: 'Andhra Pradesh', code: 'AP', type: 'STATE', zone: 'SOUTH', rpo: 'Visakhapatnam / Vijayawada', capital: 'Amaravati' },
  { name: 'Arunachal Pradesh', code: 'AR', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Itanagar' },
  { name: 'Assam', code: 'AS', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Dispur' },
  { name: 'Bihar', code: 'BR', type: 'STATE', zone: 'EAST', rpo: 'Patna (RPO Patna)', capital: 'Patna' },
  { name: 'Chhattisgarh', code: 'CG', type: 'STATE', zone: 'CENTRAL', rpo: 'Raipur (RPO Raipur)', capital: 'Raipur' },
  { name: 'Goa', code: 'GA', type: 'STATE', zone: 'WEST', rpo: 'Panaji (RPO Goa)', capital: 'Panaji' },
  { name: 'Gujarat', code: 'GJ', type: 'STATE', zone: 'WEST', rpo: 'Ahmedabad / Surat', capital: 'Gandhinagar' },
  { name: 'Haryana', code: 'HR', type: 'STATE', zone: 'NORTH', rpo: 'Chandigarh / Gurugram', capital: 'Chandigarh' },
  { name: 'Himachal Pradesh', code: 'HP', type: 'STATE', zone: 'NORTH', rpo: 'Shimla (RPO Shimla)', capital: 'Shimla' },
  { name: 'Jharkhand', code: 'JH', type: 'STATE', zone: 'EAST', rpo: 'Ranchi (RPO Ranchi)', capital: 'Ranchi' },
  { name: 'Karnataka', code: 'KA', type: 'STATE', zone: 'SOUTH', rpo: 'Bengaluru (RPO Bengaluru)', capital: 'Bengaluru' },
  { name: 'Kerala', code: 'KL', type: 'STATE', zone: 'SOUTH', rpo: 'Cochin / Trivandrum / Kozhikode', capital: 'Thiruvananthapuram' },
  { name: 'Madhya Pradesh', code: 'MP', type: 'STATE', zone: 'CENTRAL', rpo: 'Bhopal (RPO Bhopal)', capital: 'Bhopal' },
  { name: 'Maharashtra', code: 'MH', type: 'STATE', zone: 'WEST', rpo: 'Mumbai / Pune / Nagpur', capital: 'Mumbai' },
  { name: 'Manipur', code: 'MN', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Imphal' },
  { name: 'Meghalaya', code: 'ML', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Shillong' },
  { name: 'Mizoram', code: 'MZ', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Aizawl' },
  { name: 'Nagaland', code: 'NL', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Kohima' },
  { name: 'Odisha', code: 'OD', type: 'STATE', zone: 'EAST', rpo: 'Bhubaneswar (RPO Bhubaneswar)', capital: 'Bhubaneswar' },
  { name: 'Punjab', code: 'PB', type: 'STATE', zone: 'NORTH', rpo: 'Chandigarh / Jalandhar / Amritsar', capital: 'Chandigarh' },
  { name: 'Rajasthan', code: 'RJ', type: 'STATE', zone: 'NORTH', rpo: 'Jaipur (RPO Jaipur)', capital: 'Jaipur' },
  { name: 'Sikkim', code: 'SK', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Kolkata (RPO Kolkata)', capital: 'Gangtok' },
  { name: 'Tamil Nadu', code: 'TN', type: 'STATE', zone: 'SOUTH', rpo: 'Chennai / Madurai / Coimbatore', capital: 'Chennai' },
  { name: 'Telangana', code: 'TS', type: 'STATE', zone: 'SOUTH', rpo: 'Hyderabad (RPO Hyderabad)', capital: 'Hyderabad' },
  { name: 'Tripura', code: 'TR', type: 'STATE', zone: 'NORTH_EAST', rpo: 'Guwahati (RPO Guwahati)', capital: 'Agartala' },
  { name: 'Uttar Pradesh', code: 'UP', type: 'STATE', zone: 'NORTH', rpo: 'Lucknow / Ghaziabad / Bareilly', capital: 'Lucknow' },
  { name: 'Uttarakhand', code: 'UK', type: 'STATE', zone: 'NORTH', rpo: 'Dehradun (RPO Dehradun)', capital: 'Dehradun' },
  { name: 'West Bengal', code: 'WB', type: 'STATE', zone: 'EAST', rpo: 'Kolkata (RPO Kolkata)', capital: 'Kolkata' },

  // 8 Union Territories
  { name: 'Andaman and Nicobar Islands', code: 'AN', type: 'UT', zone: 'SOUTH', rpo: 'Kolkata (POPSK Port Blair)', capital: 'Port Blair' },
  { name: 'Chandigarh', code: 'CH', type: 'UT', zone: 'NORTH', rpo: 'Chandigarh (RPO Chandigarh)', capital: 'Chandigarh' },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', code: 'DN', type: 'UT', zone: 'WEST', rpo: 'Ahmedabad / Mumbai', capital: 'Daman' },
  { name: 'Delhi', code: 'DL', type: 'UT', zone: 'NORTH', rpo: 'Delhi (RPO Delhi / CPV)', capital: 'New Delhi' },
  { name: 'Jammu and Kashmir', code: 'JK', type: 'UT', zone: 'NORTH', rpo: 'Jammu / Srinagar', capital: 'Srinagar / Jammu' },
  { name: 'Ladakh', code: 'LA', type: 'UT', zone: 'NORTH', rpo: 'Jammu (POPSK Leh)', capital: 'Leh' },
  { name: 'Lakshadweep', code: 'LD', type: 'UT', zone: 'SOUTH', rpo: 'Cochin (POPSK Kavaratti)', capital: 'Kavaratti' },
  { name: 'Puducherry', code: 'PY', type: 'UT', zone: 'SOUTH', rpo: 'Chennai (POPSK Puducherry)', capital: 'Puducherry' },
];

export const ALL_INDIAN_STATES: string[] = INDIAN_STATES_DATA.map((s) => s.name);

export const ALL_PASSPORT_OFFICES: string[] = [
  'Delhi (RPO Delhi / CPV Division)',
  'Mumbai (RPO Mumbai)',
  'Bengaluru (RPO Bengaluru)',
  'Hyderabad (RPO Hyderabad)',
  'Chennai (RPO Chennai)',
  'Kolkata (RPO Kolkata)',
  'Ahmedabad (RPO Ahmedabad)',
  'Pune (RPO Pune)',
  'Chandigarh (RPO Chandigarh)',
  'Lucknow (RPO Lucknow)',
  'Jaipur (RPO Jaipur)',
  'Cochin (RPO Cochin)',
  'Trivandrum (RPO Trivandrum)',
  'Kozhikode (RPO Kozhikode)',
  'Malappuram (RPO Malappuram)',
  'Bhopal (RPO Bhopal)',
  'Patna (RPO Patna)',
  'Ranchi (RPO Ranchi)',
  'Bhubaneswar (RPO Bhubaneswar)',
  'Guwahati (RPO Guwahati / North East)',
  'Goa (RPO Panaji)',
  'Dehradun (RPO Dehradun)',
  'Jammu (RPO Jammu)',
  'Srinagar (RPO Srinagar)',
  'Shimla (RPO Shimla)',
  'Raipur (RPO Raipur)',
  'Amritsar (RPO Amritsar)',
  'Jalandhar (RPO Jalandhar)',
  'Surat (RPO Surat)',
  'Nagpur (RPO Nagpur)',
  'Visakhapatnam (RPO Visakhapatnam)',
  'Vijayawada (RPO Vijayawada)',
  'Bareilly (RPO Bareilly)',
  'Ghaziabad (RPO Ghaziabad)',
  'Madurai (RPO Madurai)',
  'Coimbatore (RPO Coimbatore)',
  'Tiruchirappalli (RPO Trichy)',
  'CPV Delhi (Diplomatic & Official Passports Division)'
];
