import React, { createContext, useContext, useState } from 'react';

const AuthRoleContext = createContext(null);

export function AuthRoleProvider({ children }) {
  // 'admin' has maximum power & control; 'user' is read-only security analyst
  const [role, setRole] = useState('admin');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [mobilePreviewModalOpen, setMobilePreviewModalOpen] = useState(false);
  const [adminControlModalOpen, setAdminControlModalOpen] = useState(false);
  const [quarantinedAgents, setQuarantinedAgents] = useState([]);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message, type = 'info') => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const toggleRole = () => {
    const nextRole = role === 'admin' ? 'user' : 'admin';
    setRole(nextRole);
    showToast(
      nextRole === 'admin'
        ? 'Switched to Admin Panel (Maximum Control Active)'
        : 'Switched to User Panel (Read-Only Mode Active)',
      nextRole === 'admin' ? 'success' : 'info'
    );
  };

  const quarantineAgent = (agentName) => {
    if (role !== 'admin') {
      showToast('Permission Denied: Admin authorization required', 'error');
      return;
    }
    if (!quarantinedAgents.includes(agentName)) {
      setQuarantinedAgents((prev) => [...prev, agentName]);
      showToast(`🚨 [ADMIN ACTION] Agent "${agentName}" has been quarantined & killed.`, 'warning');
    }
  };

  const unquarantineAgent = (agentName) => {
    if (role !== 'admin') return;
    setQuarantinedAgents((prev) => prev.filter((a) => a !== agentName));
    showToast(`✅ [ADMIN ACTION] Agent "${agentName}" quarantine lifted.`, 'success');
  };

  const userProfile =
    role === 'admin'
      ? {
          name: 'Admin',
          roleTitle: 'Security Analyst & Administrator',
          roleBadge: 'SUPER ADMIN',
          avatarLetter: 'A',
          canOverride: true,
          canQuarantine: true,
          canModifyRules: true,
          canExportLogs: true,
        }
      : {
          name: 'Security Analyst',
          roleTitle: 'Security Analyst (User)',
          roleBadge: 'USER / ANALYST',
          avatarLetter: 'U',
          canOverride: false,
          canQuarantine: false,
          canModifyRules: false,
          canExportLogs: false,
        };

  return (
    <AuthRoleContext.Provider
      value={{
        role,
        setRole,
        toggleRole,
        isAdmin: role === 'admin',
        userProfile,
        isMobileNavOpen,
        setIsMobileNavOpen,
        mobilePreviewModalOpen,
        setMobilePreviewModalOpen,
        adminControlModalOpen,
        setAdminControlModalOpen,
        quarantinedAgents,
        quarantineAgent,
        unquarantineAgent,
        activeTab,
        setActiveTab,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AuthRoleContext.Provider>
  );
}

export function useAuthRole() {
  const context = useContext(AuthRoleContext);
  if (!context) {
    throw new Error('useAuthRole must be used within an AuthRoleProvider');
  }
  return context;
}
