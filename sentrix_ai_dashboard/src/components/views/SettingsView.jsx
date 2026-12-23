import React, { useState } from 'react';
import { Settings, Lock, CheckCircle2, Sliders, Shield } from 'lucide-react';
import { useAuthRole } from '../../context/AuthRoleContext';

export default function SettingsView() {
  const { isAdmin, showToast } = useAuthRole();
  const [semanticAudit, setSemanticAudit] = useState(true);
  const [blockHighRisk, setBlockHighRisk] = useState(true);
  const [dualSignAuth, setDualSignAuth] = useState(true);
  const [webhookUrl, setWebhookUrl] = useState('https://security.internal.corp/sentrix/alerts');

  const handleSave = (e) => {
    e.preventDefault();
    if (!isAdmin) {
      showToast('Action Forbidden: Admin role required to save system settings.', 'error');
      return;
    }
    showToast('System configuration saved successfully!', 'success');
  };

  return (
    <div className="space-y-5 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-white">System Security & Control Settings</h2>
        <p className="text-xs text-slate-400">
          {isAdmin 
            ? 'Administrator Access: Full authority to modify engine policies and security webhooks.' 
            : 'Read-Only Mode: User privileges are restricted from modifying system policies.'
          }
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-white">Automated Firewall Policies</h3>

          <div className="flex items-center justify-between p-3 rounded-lg bg-[#070b16] border border-slate-800">
            <div>
              <div className="text-xs font-semibold text-white">Real-Time Semantic Inspection</div>
              <div className="text-[11px] text-slate-400">Inspect every LLM function call and SQL query against semantic boundary models.</div>
            </div>
            <input
              type="checkbox"
              checked={semanticAudit}
              disabled={!isAdmin}
              onChange={(e) => setSemanticAudit(e.target.checked)}
              className="w-4 h-4 accent-cyan-400 rounded cursor-pointer disabled:opacity-50"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-[#070b16] border border-slate-800">
            <div>
              <div className="text-xs font-semibold text-white">Automatic Immediate Block on Score &gt; 80</div>
              <div className="text-[11px] text-slate-400">Drop unauthorized connections instantly without manual analyst approval.</div>
            </div>
            <input
              type="checkbox"
              checked={blockHighRisk}
              disabled={!isAdmin}
              onChange={(e) => setBlockHighRisk(e.target.checked)}
              className="w-4 h-4 accent-cyan-400 rounded cursor-pointer disabled:opacity-50"
            />
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-[#070b16] border border-slate-800">
            <div>
              <div className="text-xs font-semibold text-white">Dual-Signature Authorization for Financial APIs</div>
              <div className="text-[11px] text-slate-400">Require secondary analyst validation on payment_api modifications.</div>
            </div>
            <input
              type="checkbox"
              checked={dualSignAuth}
              disabled={!isAdmin}
              onChange={(e) => setDualSignAuth(e.target.checked)}
              className="w-4 h-4 accent-cyan-400 rounded cursor-pointer disabled:opacity-50"
            />
          </div>
        </div>

        <div className="bg-[#0c1322] border border-[#172642] rounded-xl p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">Incident Response Webhook</h3>
          <div className="space-y-1">
            <label className="text-xs text-slate-400">SIEM / SOC Webhook Endpoint</label>
            <input
              type="url"
              value={webhookUrl}
              disabled={!isAdmin}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="w-full bg-[#070b16] border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 font-mono focus:border-cyan-500 focus:outline-none disabled:opacity-50"
            />
          </div>
        </div>

        {isAdmin ? (
          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition"
          >
            Save Security Settings
          </button>
        ) : (
          <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center gap-2">
            <Lock size={14} className="text-slate-500" />
            <span>Settings modification disabled for User role. Switch to Admin mode to change configurations.</span>
          </div>
        )}
      </form>
    </div>
  );
}
