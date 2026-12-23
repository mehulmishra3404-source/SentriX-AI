import React, { useState } from 'react';
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';
import HeaderGreeting from './components/HeaderGreeting';
import MetricCards from './components/MetricCards';
import RiskDistributionCard from './components/RiskDistributionCard';
import ThreatSummaryCard from './components/ThreatSummaryCard';
import LiveActivityCard from './components/LiveActivityCard';
import SecurityEventsTable from './components/SecurityEventsTable';
import SemanticAnalysisCard from './components/SemanticAnalysisCard';
import EventDetailsPanel from './components/EventDetailsPanel';
import BottomStatusBar from './components/BottomStatusBar';
import AdminControlModal from './components/AdminControlModal';
import MobilePreviewModal, { PhoneFrame } from './components/MobilePreviewModal';

import AuditLogsView from './components/views/AuditLogsView';
import AnalyticsView from './components/views/AnalyticsView';
import ThreatIntelligenceView from './components/views/ThreatIntelligenceView';
import SettingsView from './components/views/SettingsView';

import { 
  INITIAL_METRICS, 
  RISK_DISTRIBUTION, 
  THREAT_SUMMARY, 
  LIVE_ACTIVITY, 
  SECURITY_EVENTS, 
  SEMANTIC_ANALYSIS 
} from './data/mockSecurityData';

import { useAuthRole } from './context/AuthRoleContext';
import { CheckCircle, AlertCircle, Info, ShieldAlert } from 'lucide-react';

export default function App() {
  const { 
    activeTab, 
    isAdmin, 
    adminControlModalOpen, 
    setAdminControlModalOpen, 
    mobilePreviewModalOpen, 
    setMobilePreviewModalOpen,
    toastMessage,
    showToast 
  } = useAuthRole();

  // State initialized with the exact data from screenshot
  const [metrics, setMetrics] = useState(INITIAL_METRICS);
  const [riskData, setRiskData] = useState(RISK_DISTRIBUTION);
  const [threats, setThreats] = useState(THREAT_SUMMARY);
  const [activities, setActivities] = useState(LIVE_ACTIVITY);
  const [events, setEvents] = useState(SECURITY_EVENTS);
  
  // Default selected event is #2 (WeatherAgent -> salary_database) as shown in the screenshot!
  const [selectedEvent, setSelectedEvent] = useState(SECURITY_EVENTS[1]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Manual refresh / live sync
  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast('Dashboard metrics synchronized with live AI cluster.', 'success');
    }, 600);
  };

  // Event override handler (Admin power)
  const handleOverrideDecision = (eventId, newDecision) => {
    setEvents((prev) =>
      prev.map((evt) => (evt.id === eventId ? { ...evt, decision: newDecision } : evt))
    );
    if (selectedEvent && selectedEvent.id === eventId) {
      setSelectedEvent((prev) => ({ ...prev, decision: newDecision }));
    }
  };

  // Threat simulation handler (Admin power)
  const handleSimulateThreat = (threatObj) => {
    const pad = (n) => String(n).padStart(2, '0');
    const now = new Date();
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const fullTimeStr = `2025-08-12 ${timeStr}`;

    const newEvent = {
      id: events.length + 1,
      timestamp: fullTimeStr,
      agent: threatObj.agent,
      resource: threatObj.target,
      action: 'Read',
      identity: 'VERIFIED',
      intent: threatObj.type === 'allow' ? 'SAFE' : 'SUSPICIOUS',
      policy: threatObj.type === 'allow' ? 'ALLOWED' : 'DENIED',
      riskScore: threatObj.type === 'critical' ? 100 : threatObj.type === 'block' ? 95 : threatObj.type === 'review' ? 55 : 10,
      decision: threatObj.type === 'allow' ? 'ALLOW' : threatObj.type === 'review' ? 'REVIEW' : 'BLOCK',
      reasons: [threatObj.title, threatObj.desc],
      context: [`Simulated Payload: ${threatObj.payload}`, 'Target: Active Interceptor Guardrail'],
      flow: {
        from: threatObj.agent,
        to: threatObj.target,
        outcome: threatObj.type === 'allow' ? 'ALLOWED' : threatObj.type === 'review' ? 'REVIEW' : 'BLOCKED'
      }
    };

    setEvents((prev) => [newEvent, ...prev]);
    setSelectedEvent(newEvent);

    // Update metrics
    setMetrics((prev) => ({
      ...prev,
      totalRequests: prev.totalRequests + 1,
      blocked: threatObj.type === 'block' || threatObj.type === 'critical' ? prev.blocked + 1 : prev.blocked,
      criticalThreats: threatObj.type === 'critical' ? prev.criticalThreats + 1 : prev.criticalThreats,
      review: threatObj.type === 'review' ? prev.review + 1 : prev.review,
      allowed: threatObj.type === 'allow' ? prev.allowed + 1 : prev.allowed,
    }));

    // Prepend to live activity
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        tag: threatObj.type === 'allow' ? 'ALLOW' : threatObj.type === 'review' ? 'REVIEW' : 'BLOCK',
        tagType: threatObj.type,
        agent: threatObj.agent,
        resource: threatObj.target,
        action: 'Read',
        status: threatObj.type === 'allow' ? 'ALLOW' : threatObj.type === 'review' ? 'REVIEW' : 'BLOCK',
        risk: threatObj.type === 'critical' ? 'Critical' : threatObj.type === 'block' ? 'High Risk' : 'Medium Risk',
        time: timeStr,
        decision: threatObj.type === 'allow' ? 'ALLOW' : threatObj.type === 'review' ? 'REVIEW' : 'BLOCK',
      },
      ...prev.slice(0, 4)
    ]);
  };

  return (
    <div className="min-h-screen bg-[#060911] text-slate-100 flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-12 right-6 z-50 flex items-center space-x-2.5 px-4 py-3 rounded-xl shadow-2xl border text-xs font-medium backdrop-blur-md animate-in slide-in-from-right duration-200 bg-[#0d1628] border-cyan-500/40 text-cyan-200">
          {toastMessage.type === 'error' ? (
            <AlertCircle size={16} className="text-rose-400 shrink-0" />
          ) : toastMessage.type === 'warning' ? (
            <ShieldAlert size={16} className="text-amber-400 shrink-0" />
          ) : (
            <CheckCircle size={16} className="text-emerald-400 shrink-0" />
          )}
          <span>{toastMessage.message}</span>
        </div>
      )}

      {/* Top Navigation */}
      <TopNav />

      {/* Main Body with Sidebar + Content */}
      <div className="flex-1 flex w-full">
        {/* Sidebar */}
        <Sidebar />

        {/* Dynamic Content Area */}
        <main className="flex-1 p-3 sm:p-5 lg:p-6 max-w-full overflow-x-hidden">
          {activeTab === 'Dashboard' ? (
            <>
              {/* Header Greeting & Action Bar */}
              <HeaderGreeting 
                onSimulateAttack={() => setAdminControlModalOpen(true)}
                onRefreshData={handleRefreshData}
                isRefreshing={isRefreshing}
              />

              {/* 5 Primary KPI Cards */}
              <MetricCards metrics={metrics} />

              {/* Middle Section: 3 Cards Grid (Risk Distribution, Threat Summary, Live Activity) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <RiskDistributionCard data={riskData} totalRequests={metrics.totalRequests} />
                <ThreatSummaryCard threats={threats} />
                <LiveActivityCard 
                  activities={activities} 
                  onSelectActivity={(act) => {
                    const found = events.find((e) => e.agent === act.agent && e.resource === act.resource);
                    if (found) setSelectedEvent(found);
                  }}
                />
              </div>

              {/* Lower Section: Security Events Table & Semantic Security Analysis */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                {/* Left 2 Columns: Security Events Table */}
                <div className="lg:col-span-2">
                  <SecurityEventsTable 
                    events={events}
                    selectedEvent={selectedEvent}
                    onSelectEvent={(evt) => setSelectedEvent(evt)}
                    onOverrideDecision={handleOverrideDecision}
                  />
                </div>

                {/* Right 1 Column: Semantic Security Analysis */}
                <div className="lg:col-span-1">
                  <SemanticAnalysisCard data={SEMANTIC_ANALYSIS} />
                </div>
              </div>

              {/* Bottom Section: Event Details & Mobile Responsive Phone Mockup matching screenshot 1:1 */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 mt-6 items-start">
                <div className={selectedEvent ? "xl:col-span-8" : "xl:col-span-12"}>
                  {selectedEvent && (
                    <EventDetailsPanel 
                      event={selectedEvent} 
                      onClose={() => setSelectedEvent(null)}
                      onOverrideDecision={handleOverrideDecision}
                    />
                  )}
                </div>

                {/* Docked Mobile Responsive Phone Frame preview matching bottom-right of screenshot */}
                <div className="hidden xl:flex xl:col-span-4 justify-center items-start pt-6">
                  <PhoneFrame 
                    metrics={metrics}
                    liveActivity={activities}
                    riskDistribution={riskData}
                    compact={true}
                  />
                </div>
              </div>
            </>
          ) : activeTab === 'Audit Logs' ? (
            <AuditLogsView events={events} />
          ) : activeTab === 'Analytics' ? (
            <AnalyticsView />
          ) : activeTab === 'Threat Intelligence' ? (
            <ThreatIntelligenceView />
          ) : (
            <SettingsView />
          )}
        </main>
      </div>

      {/* Bottom Status Bar */}
      <BottomStatusBar onAutoRefreshTrigger={handleRefreshData} />

      {/* Admin Power Center Modal (Full Control) */}
      <AdminControlModal 
        isOpen={adminControlModalOpen}
        onClose={() => setAdminControlModalOpen(false)}
        onSimulateThreat={handleSimulateThreat}
        events={events}
      />

      {/* Mobile Responsive Preview Frame (replicates bottom right phone mockup) */}
      <MobilePreviewModal 
        isOpen={mobilePreviewModalOpen}
        onClose={() => setMobilePreviewModalOpen(false)}
        metrics={metrics}
        liveActivity={activities}
        riskDistribution={riskData}
      />
    </div>
  );
}
