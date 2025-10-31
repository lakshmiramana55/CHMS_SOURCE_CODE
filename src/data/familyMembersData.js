// Sample family members data
export const familyMembersData = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Smith',
    relationship: 'Spouse',
    gender: 'Male',
    birthDate: '1985-03-15',
    email: 'john.smith@email.com',
    phone: '(555) 123-4567',
    address: '123 Main Street',
    city: 'Springfield',
    state: 'Illinois',
    zipCode: '62701',
    emergencyContact: 'Jane Smith',
    emergencyPhone: '(555) 123-4568',
    medicalInfo: 'No known medical conditions',
    allergies: 'Peanuts',
    medications: 'None'
  },
  {
    id: 2,
    firstName: 'Sarah',
    lastName: 'Smith',
    relationship: 'Child',
    gender: 'Female',
    birthDate: '2010-07-22',
    email: 'sarah.smith@email.com',
    phone: '(555) 123-4569',
    address: '123 Main Street',
    city: 'Springfield',
    state: 'Illinois',
    zipCode: '62701',
    emergencyContact: 'John Smith',
    emergencyPhone: '(555) 123-4567',
    medicalInfo: 'Active and healthy',
    allergies: 'None',
    medications: 'None'
  },
  {
    id: 3,
    firstName: 'Michael',
    lastName: 'Smith',
    relationship: 'Child',
    gender: 'Male',
    birthDate: '2012-11-08',
    email: 'michael.smith@email.com',
    phone: '(555) 123-4570',
    address: '123 Main Street',
    city: 'Springfield',
    state: 'Illinois',
    zipCode: '62701',
    emergencyContact: 'John Smith',
    emergencyPhone: '(555) 123-4567',
    medicalInfo: 'Active and healthy',
    allergies: 'None',
    medications: 'None'
  },
  {
    id: 4,
    firstName: 'Mary',
    lastName: 'Johnson',
    relationship: 'Parent',
    gender: 'Female',
    birthDate: '1960-05-12',
    email: 'mary.johnson@email.com',
    phone: '(555) 123-4571',
    address: '456 Oak Avenue',
    city: 'Springfield',
    state: 'Illinois',
    zipCode: '62702',
    emergencyContact: 'Robert Johnson',
    emergencyPhone: '(555) 123-4572',
    medicalInfo: 'High blood pressure',
    allergies: 'Penicillin',
    medications: 'Lisinopril 10mg daily'
  },
  {
    id: 5,
    firstName: 'David',
    lastName: 'Smith',
    relationship: 'Sibling',
    gender: 'Male',
    birthDate: '1988-09-30',
    email: 'david.smith@email.com',
    phone: '(555) 123-4573',
    address: '789 Pine Street',
    city: 'Chicago',
    state: 'Illinois',
    zipCode: '60601',
    emergencyContact: 'Lisa Smith',
    emergencyPhone: '(555) 123-4574',
    medicalInfo: 'No known medical conditions',
    allergies: 'None',
    medications: 'None'
  }
];

// Helper functions
export const getFamilyMemberById = (id) => {
  return familyMembersData.find(member => member.id === id);
};

export const getFamilyMembersByRelationship = (relationship) => {
  return familyMembersData.filter(member => member.relationship === relationship);
};

export const addFamilyMember = (memberData) => {
  const newMember = {
    id: Date.now(), // Simple ID generation
    ...memberData
  };
  familyMembersData.push(newMember);
  return newMember;
};

export const updateFamilyMember = (id, updatedData) => {
  const index = familyMembersData.findIndex(member => member.id === id);
  if (index !== -1) {
    familyMembersData[index] = { ...familyMembersData[index], ...updatedData };
    return familyMembersData[index];
  }
  return null;
};

export const deleteFamilyMember = (id) => {
  const index = familyMembersData.findIndex(member => member.id === id);
  if (index !== -1) {
    return familyMembersData.splice(index, 1)[0];
  }
  return null;
};
