import React from 'react';
import DemoAccountCard from './DemoAccountCard';

const DemoAccounts = () => {
  const demoAccounts = [
    {
      id: 1,
      role: 'Super Administrator',
      description: 'Full system access',
      email: 'admin@churchhub.com'
    },
    {
      id: 2,
      role: 'Church Administrator',
      description: 'Church-wide management',
      email: 'churchadmin@churchhub.com'
    },
    {
      id: 3,
      role: 'Pastor John',
      description: 'Senior Pastor',
      email: 'pastor@churchhub.com'
    },
    {
      id: 4,
      role: 'John Smith',
      description: 'Head of Family',
      email: 'headoffamily@churchhub.com'
    },
    {
      id: 5,
      role: 'Jane Doe',
      description: 'Church Member',
      email: 'member@churchhub.com'
    }
  ];

  return (
    <div className="w-full">
      <div className="text-center mb-2">
        <h2 className="text-2xl font-semibold text-gray-900 mb-1">
          Demo Accounts
        </h2>
        <p className="text-gray-600 text-sm">
          Try different user roles
        </p>
      </div>
      <div className="space-y-2">
        {demoAccounts.map((account) => (
          <DemoAccountCard
            key={account.id}
            role={account.role}
            description={account.description}
            email={account.email}
          />
        ))}
      </div>
    </div>
  );
};

export default DemoAccounts;
