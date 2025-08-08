// src/routes/routes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// ADMIN
import AdminDashboard from '../pages/admin/dashboard';
import AdminUsers from '../pages/admin/users';
import AdminListUsers from '../pages/admin/approveUsers';
import AdminTransactions from '../pages/admin/transactions';
import AdminComplaints from '../pages/admin/complaints';
import AdminCompensations from '../pages/admin/compensations';
import AdminMediations from '../pages/admin/mediations';

// FRANCHISOR
import FranchisorDashboard from '../pages/franchisor/dashboard';
import Contracts from '../pages/franchisor/contracts';
import ComplaintRules from '../pages/franchisor/complaintRules';
import Agreements from '../pages/franchisor/agreements';
import Franchisees from '../pages/franchisor/franchisees';
import Audits from '../pages/franchisor/audits';
import Profile from '../pages/franchisor/profile';
import AuditScore from '../pages/franchisor/auditScores';
import FranchisorTransactions from '../pages/franchisor/transactions';
import FranchisorComplaints from '../pages/franchisor/complaints';
import FranchisorCompensations from '../pages/franchisor/compensations';
import FranchisorMediations from '../pages/franchisor/mediations';

// FRANCHISEE
import FranchiseeDashboard from '../pages/franchisee/dashboard';
import FranchiseeTransactions from '../pages/franchisee/transactions';
import FranchiseeComplaints from '../pages/franchisee/complaints';
import FranchiseeContracts from '../pages/franchisee/contracts';
import FranchiseeAgreements from '../pages/franchisee/agreements';
import FranchiseeCompensations from '../pages/franchisee/compensations';
import FranchiseeProducts from '../pages/franchisee/products';
import FranchiseeCompensationsList from '../pages/franchisee/listCompensations';
import FranchiseeMediations from '../pages/franchisee/mediations';
import FranchiseeAuditScore from '../pages/franchisee/auditScores';

// CONSUMER
import ConsumerDashboard from '../pages/consumer/dashboard';
import ConsumerTransactions from '../pages/consumer/transactions';
import ConsumerComplaints from '../pages/consumer/complaints';
import ConsumerComplaintsList from '../pages/consumer/listComplaints';
import ConsumerCompensations from '../pages/consumer/compensations';
import ConsumerListFranchisees from '../pages/consumer/franchisees';
import ConsumerFranchisees from '../pages/consumer/viewFranchisees';

// REGULATOR
import RegulatorDashboard from '../pages/regulator/dashboard';
import RegulatorAgreements from '../pages/regulator/agreements';
import RegulatorContracts from '../pages/regulator/contracts';
import RegulatorMonitor from '../pages/regulator/monitor';
import RegulatorFranchisor from '../pages/regulator/franchisor';
import RegulatorCompensation from '../pages/regulator/compensations';
import RegulatorComplaint from '../pages/regulator/complaints';

// MEDIATOR
import MediatorDashboard from '../pages/mediator/dashboard';
import Mediations from '../pages/mediator/mediations';
import ListMediations from '../pages/mediator/listMediations';
import Bpsks from '../pages/mediator/bpsks';
import MediatorComplaint from '../pages/mediator/complaints';
import MediatorCompensation from '../pages/mediator/compensations';

const AppRoutes = () => {
  return (
      <Routes>
        {/* ADMIN */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/users/list" element={<AdminListUsers />} />
        <Route path="/admin/transactions" element={<AdminTransactions />} />
        <Route path="/admin/complaints" element={<AdminComplaints />} />
        <Route path="/admin/compensations" element={<AdminCompensations />} />
        <Route path="/admin/mediations" element={<AdminMediations />} />

        {/* FRANCHISOR */}
        <Route path="/franchisor/dashboard" element={<FranchisorDashboard />} />
        <Route path="/franchisor/contracts" element={<Contracts />} />
        <Route path="/franchisor/agreements" element={<Agreements />} />
        <Route path="/franchisor/franchisees" element={<Franchisees />} />
        <Route path="/franchisor/audits" element={<Audits />} />
        <Route path="/franchisor/profile" element={<Profile />} />
        <Route path="/franchisor/complaint-rule" element={<ComplaintRules />} />
        <Route path="/franchisor/audit-score" element={<AuditScore />} />
        <Route path="/franchisor/transactions" element={<FranchisorTransactions />} />
        <Route path="/franchisor/complaints" element={<FranchisorComplaints />} />
        <Route path="/franchisor/compensations" element={<FranchisorCompensations />} />
        <Route path="/franchisor/mediations" element={<FranchisorMediations />} />

        {/* FRANCHISEE */}
        <Route path="/franchisee/dashboard" element={<FranchiseeDashboard />} />
        <Route path="/franchisee/transactions" element={<FranchiseeTransactions />} />
        <Route path="/franchisee/complaints" element={<FranchiseeComplaints />} />
        <Route path="/franchisee/products" element={<FranchiseeProducts />} />
        <Route path="/franchisee/contracts" element={<FranchiseeContracts />} />
        <Route path="/franchisee/agreements" element={<FranchiseeAgreements />} />
        <Route path="/franchisee/compensations" element={<FranchiseeCompensations />} />
        <Route path="/franchisee/compensations/list" element={<FranchiseeCompensationsList />} />
        <Route path="/franchisee/mediations" element={<FranchiseeMediations />} />
        <Route path="/franchisee/audit-score" element={<FranchiseeAuditScore />} />

        {/* CONSUMER */}
        <Route path="/consumer/dashboard" element={<ConsumerDashboard />} />
        <Route path="/consumer/transactions" element={<ConsumerTransactions />} />
        <Route path="/consumer/complaints" element={<ConsumerComplaints />} />
        <Route path="/consumer/complaints/list" element={<ConsumerComplaintsList />} />
        <Route path="/consumer/compensations" element={<ConsumerCompensations />} />
        <Route path="/consumer/franchisees" element={<ConsumerListFranchisees />} />
        <Route path="/consumer/franchisees/view/:id" element={<ConsumerFranchisees />} />

        {/* REGULATOR */}
        <Route path="/regulator/dashboard" element={<RegulatorDashboard />} />
        <Route path="/regulator/agreements" element={<RegulatorAgreements />} />
        <Route path="/regulator/contracts" element={<RegulatorContracts />} />
        <Route path="/regulator/monitor" element={<RegulatorMonitor />} />
        <Route path="/regulator/franchisors" element={<RegulatorFranchisor />} />
        <Route path="/regulator/compensations" element={<RegulatorCompensation />} />
        <Route path="/regulator/complaints" element={<RegulatorComplaint />} />

        {/* MEDIATOR */}
        <Route path="/mediator/dashboard" element={<MediatorDashboard />} />
        <Route path="/mediator/mediations" element={<Mediations />} />
        <Route path="/mediator/mediations/list" element={<ListMediations />} />
        <Route path="/mediator/bpsks" element={<Bpsks />} />
        <Route path="/mediator/compensations" element={<MediatorCompensation />} />
        <Route path="/mediator/complaints" element={<MediatorComplaint />} />
      </Routes>
  );
};

export default AppRoutes;
