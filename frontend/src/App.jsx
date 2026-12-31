import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || '/api'

const navigation = [
  'Overview',
  'Security Scanner',
  'Data Protection',
  'Attack Path Analysis',
  'AI Agent Security',
  'Supply Chain Security',
  'Fraud Protection',
  'Voice Security Assistant'
]

function App() {
  const [activeTab, setActiveTab] = useState('Overview')

  const [voiceIncidentForm, setVoiceIncidentForm] = useState({
    title: '',
    source: 'GitHub',
    description: '',
    affected_asset: '',
    severity: 'High'
  })
  const [voiceIncident, setVoiceIncident] = useState(null)
  const [voiceIncidentError, setVoiceIncidentError] = useState('')
  const [voiceIncidentLoading, setVoiceIncidentLoading] = useState(false)
  const [voiceApprovalLoading, setVoiceApprovalLoading] = useState(false)
  const [voiceApprovalStatus, setVoiceApprovalStatus] = useState(null)
  const [voiceApprovedBy, setVoiceApprovedBy] = useState('Security Administrator')

  const [scanResult, setScanResult] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [error, setError] = useState('')

  const [credentialResult, setCredentialResult] = useState(null)
  const [credentialScanning, setCredentialScanning] = useState(false)
  const [credentialError, setCredentialError] = useState('')

  const [attackPathResult, setAttackPathResult] = useState(null)
  const [attackPathScanning, setAttackPathScanning] = useState(false)
  const [attackPathError, setAttackPathError] = useState('')

  const [aiAgentResult, setAiAgentResult] = useState(null)
  const [aiAgentScanning, setAiAgentScanning] = useState(false)
  const [aiAgentError, setAiAgentError] = useState('')

  // FEATURE 4: SUPPLY CHAIN SECURITY
  const [supplyChainResult, setSupplyChainResult] = useState(null)
  const [supplyChainScanning, setSupplyChainScanning] = useState(false)
  const [supplyChainError, setSupplyChainError] = useState('')

  // FEATURE 5: BUSINESS FRAUD PROTECTION
  const [fraudForm, setFraudForm] = useState({
    transaction_type: 'invoice',
    claimed_company: '',
    sender_email: '',
    sender_domain: '',
    known_company_domain: '',
    invoice_number: '',
    amount: 0,
    currency: 'INR',
    urgent_payment: false,
    bank_account_changed: false,
    unusual_request: false,
    attachment_extension: '.pdf'
  })

  const [fraudResult, setFraudResult] = useState(null)
  const [fraudScanning, setFraudScanning] = useState(false)
  const [fraudError, setFraudError] = useState('')


  async function runScan() {
    setScanning(true)
    setError('')
    setScanResult(null)

    try {
      const response = await fetch(`${API_URL}/security/scan`, {
        method: 'POST'
      })

      if (!response.ok) {
        throw new Error('Security scan request failed.')
      }

      setScanResult(await response.json())
    } catch (err) {
      setError(err.message)
    } finally {
      setScanning(false)
    }
  }

  async function runCredentialScan() {
    setCredentialScanning(true)
    setCredentialError('')
    setCredentialResult(null)

    try {
      const response = await fetch(`${API_URL}/security/credentials/scan`, {
        method: 'POST'
      })

      if (!response.ok) {
        throw new Error('Credential scan request failed.')
      }

      setCredentialResult(await response.json())
    } catch (err) {
      setCredentialError(err.message)
    } finally {
      setCredentialScanning(false)
    }
  }

  async function runAttackPathAnalysis() {
    setAttackPathScanning(true)
    setAttackPathError('')
    setAttackPathResult(null)

    try {
      const response = await fetch(
        `${API_URL}/security/attack-path/analyze`,
        {
          method: 'POST'
        }
      )

      if (!response.ok) {
        throw new Error('Attack path analysis request failed.')
      }

      setAttackPathResult(await response.json())
    } catch (err) {
      setAttackPathError(err.message)
    } finally {
      setAttackPathScanning(false)
    }
  }

  async function runAiAgentAnalysis() {
    setAiAgentScanning(true)
    setAiAgentError('')
    setAiAgentResult(null)

    try {
      const response = await fetch(
        `${API_URL}/security/ai-agents/analyze`,
        {
          method: 'POST'
        }
      )

      if (!response.ok) {
        throw new Error('AI Agent security analysis request failed.')
      }

      setAiAgentResult(await response.json())
    } catch (err) {
      setAiAgentError(err.message)
    } finally {
      setAiAgentScanning(false)
    }
  }

  // FEATURE 4: SOFTWARE SUPPLY CHAIN ANALYSIS
  async function runSupplyChainAnalysis() {
    setSupplyChainScanning(true)
    setSupplyChainError('')
    setSupplyChainResult(null)

    try {
      const response = await fetch(
        `${API_URL}/security/supply-chain/analyze`,
        {
          method: 'POST'
        }
      )

      if (!response.ok) {
        throw new Error('Software supply chain scan request failed.')
      }

      const data = await response.json()

      if (data.status === 'error') {
        throw new Error(data.message || 'Supply chain analysis failed.')
      }

      setSupplyChainResult(data)
    } catch (err) {
      setSupplyChainError(err.message)
    } finally {
      setSupplyChainScanning(false)
    }
  }

  async function runFraudAnalysis() {
    setFraudScanning(true)
    setFraudError('')
    setFraudResult(null)

    try {
      const response = await fetch(`${API_URL}/security/business-fraud/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...fraudForm,
          amount: Number(fraudForm.amount) || 0
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Business fraud analysis request failed.')
      }

      setFraudResult(data)
    } catch (err) {
      setFraudError(err.message || 'Unable to complete fraud analysis.')
    } finally {
      setFraudScanning(false)
    }
  }

  async function createVoiceIncident(event) {
    event.preventDefault()
    setVoiceIncidentLoading(true)
    setVoiceIncidentError('')
    setVoiceIncident(null)
    setVoiceApprovalStatus(null)

    try {
      const response = await fetch(
        `${API_URL}/security/voice-assistant/incidents`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(voiceIncidentForm)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Incident creation failed.')
      }

      setVoiceIncident({ ...data.incident, voice_briefing: data.voice_briefing, note: data.note })
    } catch (err) {
      setVoiceIncidentError(err.message)
    } finally {
      setVoiceIncidentLoading(false)
    }
  }

  async function approveVoiceIncident() {
    if (!voiceIncident?.incident_id) return

    setVoiceApprovalLoading(true)
    setVoiceIncidentError('')

    try {
      const response = await fetch(
        `${API_URL}/security/voice-assistant/approve`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            incident_id: voiceIncident.incident_id,
            action: 'Notify security team',
            approved_by: voiceApprovedBy
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Approval request failed.')
      }

      setVoiceApprovalStatus(data)
    } catch (err) {
      setVoiceIncidentError(err.message)
    } finally {
      setVoiceApprovalLoading(false)
    }
  }

  function speakVoiceBriefing() {
    const briefing = voiceIncident?.voice_briefing

    if (!briefing || !('speechSynthesis' in window)) {
      setVoiceIncidentError('Browser voice playback is not supported.')
      return
    }

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(briefing)
    utterance.lang = 'en-US'
    utterance.rate = 0.95

    window.speechSynthesis.speak(utterance)
  }

  function stopVoiceBriefing() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  async function runAllScans() {
    await Promise.allSettled([
      runScan(),
      runCredentialScan(),
      runAttackPathAnalysis(),
      runAiAgentAnalysis(),
      runSupplyChainAnalysis()
    ])
  }


  // UNIFIED SECURITY RISK ASSESSMENT

  const riskItems = [
    ...(attackPathResult?.attack_paths || []).map(item => ({
      level: item.risk_level,
      score: Number(item.risk_score)
    })),

    ...(aiAgentResult?.security_findings || []).map(item => ({
      level: item.risk_level,
      score: Number(item.risk_score)
    })),

    ...(supplyChainResult?.vulnerabilities || []).map(item => {
      const severity = String(item.severity || '').toLowerCase();

      const severityMap = {
        critical: { level: 'Critical', score: 95 },
        high: { level: 'High', score: 75 },
        moderate: { level: 'Medium', score: 50 },
        medium: { level: 'Medium', score: 50 },
        low: { level: 'Low', score: 20 }
      };

      return severityMap[severity]
        ? severityMap[severity]
        : null;
    }).filter(Boolean)
  ].filter(item =>
    ['Critical', 'High', 'Medium', 'Low'].includes(item.level) &&
    Number.isFinite(item.score)
  );

  const riskCounts = {
    Critical: riskItems.filter(item => item.level === 'Critical').length,
    High: riskItems.filter(item => item.level === 'High').length,
    Medium: riskItems.filter(item => item.level === 'Medium').length,
    Low: riskItems.filter(item => item.level === 'Low').length
  };

  const overallRiskScore = riskItems.length
    ? Math.round(
        riskItems.reduce((total, item) => total + item.score, 0) /
        riskItems.length
      )
    : null;

  const overallRiskLevel = overallRiskScore === null
    ? 'Insufficient Data'
    : overallRiskScore >= 85
      ? 'Critical'
      : overallRiskScore >= 65
        ? 'High'
        : overallRiskScore >= 40
          ? 'Medium'
          : 'Low';

  const unclassifiedFindingCount =
    Number(scanResult?.total_findings || 0) +
    Number(credentialResult?.total_findings || 0);


  return (
    <div className="app-shell">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-logo">
  <img
    src="/logo.png"
    alt="QuantaCrypt AI Logo"
    style={{
      width: '48px',
      height: '48px',
      objectFit: 'contain'
    }}
  />
</div>

          <div>
            <h2>QuantaCrypt <span>AI</span></h2>
            <small>ENTERPRISE SECURITY</small>
          </div>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          {navigation.map(item => (
            <button
              key={item}
              className={`nav-item ${activeTab === item ? 'active' : ''}`}
              onClick={() => setActiveTab(item)}
            >
              <span className="nav-icon">{item === "Overview" ? "◈" : item === "Security Scanner" ? "⌕" : item === "Data Protection" ? "⬡" : item === "Attack Path Analysis" ? "⌁" : item === "AI Agent Security" ? "✧" : item === "Supply Chain Security" ? "⛓" : item === "Fraud Protection" ? "◉" : "◌"}</span> {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>● System Operational</p>

          <div className="profile">
            <div className="profile-avatar">S</div>

            <div>
              <strong>Shraddha</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>

      </aside>

      <main className="main-content">

        <header className="topbar">
          <span>QuantaCrypt AI / {activeTab}</span>
          <span className="environment-badge">● LIVE ENVIRONMENT</span>
        </header>

        <div className="page-content">

          <div className="page-heading">

            <div>
              <p className="eyebrow">
                QUANTACRYPT AI SECURITY PLATFORM
              </p>

              <h1>
                {activeTab === 'Overview'
                  ? 'Security Overview'
                  : activeTab}
              </h1>

              <p>
                Monitor, analyze and manage your organization's security posture.
              </p>
            </div>

            {activeTab === 'Overview' && (
              <button
                className="primary-button"
                onClick={() => setActiveTab('Security Scanner')}
              >
                + Run Security Scan
              </button>
            )}

          </div>

          {/* OVERVIEW DASHBOARD */}

          {activeTab === 'Overview' && (
            <div className="dashboard-overview">
              <section className="overview-hero">
                <div className="overview-hero-content">
                  <span className="hero-eyebrow">QUANTACRYPT AI / SECURITY COMMAND CENTER</span>
                  <h1>Unified Security Intelligence</h1>
                  <p>
                    Monitor your security modules, review risk assessments,
                    and manage your organization's security posture.
                  </p>
                  <div className="hero-actions">
                    <button
                      className="primary-button"
                      onClick={runAllScans}
                      disabled={
                        scanning ||
                        credentialScanning ||
                        attackPathScanning ||
                        aiAgentScanning ||
                        supplyChainScanning
                      }
                    >
                      {scanning || credentialScanning || attackPathScanning ||
                       aiAgentScanning || supplyChainScanning
                        ? 'Scanning...'
                        : 'Run All Security Scans'}
                    </button>
                    <button
                      className="secondary-button"
                      onClick={() => setActiveTab('Security Scanner')}
                    >
                      Open Security Scanner
                    </button>
                  </div>
                </div>

                <div className="hero-risk-display">
                  <span>OVERALL RISK SCORE</span>
                  <div className="hero-risk-number">
                    {overallRiskScore === null ? '--' : overallRiskScore}
                    <small>/100</small>
                  </div>
                  <span className="hero-risk-status">{overallRiskLevel}</span>
                  <p>Based on available analysis results</p>
                </div>
              </section>

              <section className="metrics-grid">
                {[
                  {
                    title: 'Modules Scanned',
                    value: [
                      scanResult,
                      credentialResult,
                      attackPathResult,
                      aiAgentResult,
                      supplyChainResult
                    ].filter(Boolean).length + '/5',
                    note: 'Completed security scans'
                  },
                  {
                    title: 'Repository Findings',
                    value: scanResult?.total_findings ?? scanResult?.findings?.length ?? '?',
                    note: scanResult ? 'Latest repository scan' : 'Not scanned yet'
                  },
                  {
                    title: 'Credential Findings',
                    value: credentialResult?.total_findings ?? credentialResult?.findings?.length ?? '?',
                    note: credentialResult ? 'Latest credential scan' : 'Not scanned yet'
                  },
                  {
                    title: 'Fraud Risk Score',
                    value: fraudResult ? `${fraudResult.risk_score ?? 0}/100` : '?',
                    note: fraudResult ? (fraudResult.risk_level || 'Analyzed') : 'Transaction analysis pending'
                  }
                ].map((item) => (
                  <div className="metric-card" key={item.title}>
                    <p>{item.title}</p>
                    <h2>{item.value}</h2>
                    <small>{item.note}</small>
                  </div>
                ))}
              </section>

              <section className="panel" style={{ marginBottom: '24px' }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '16px'
                }}>
                  <div>
                    <h2>Unified Security Dashboard</h2>
                    <p>Live results from completed QuantaCrypt AI security scans.</p>
                  </div>

                  <button
                    className="primary-button"
                    onClick={runAllScans}
                    disabled={
                      scanning ||
                      credentialScanning ||
                      attackPathScanning ||
                      aiAgentScanning ||
                      supplyChainScanning
                    }
                  >
                    {scanning || credentialScanning || attackPathScanning ||
                     aiAgentScanning || supplyChainScanning
                      ? 'Running Security Scans...'
                      : 'Run All Security Scans'}
                  </button>
                </div>
              </section>

              <section className="panel" style={{ marginBottom: '24px' }}>
                <div className="panel-header">
                  <div>
                    <h2>Security Risk Assessment</h2>
                    <p>Risk analysis based on available security module results.</p>
                  </div>
                  <span className="status-badge">
                    {overallRiskLevel}
                  </span>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: '16px',
                  marginTop: '20px'
                }}>
                  <div className="metric-card">
                    <div className="metric-label">Risk Score</div>
                    <div className="metric-value">
                      {overallRiskScore === null ? '?' : `${overallRiskScore}/100`}
                    </div>
                    <div className="metric-label">{overallRiskLevel}</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Critical Risks</div>
                    <div className="metric-value">{riskCounts.Critical}</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">High Risks</div>
                    <div className="metric-value">{riskCounts.High}</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Medium Risks</div>
                    <div className="metric-value">{riskCounts.Medium}</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Low Risks</div>
                    <div className="metric-value">{riskCounts.Low}</div>
                  </div>

                  <div className="metric-card">
                    <div className="metric-label">Unclassified Findings</div>
                    <div className="metric-value">{unclassifiedFindingCount}</div>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '8px'
                  }}>
                    <span>Classified Risk Level</span>
                    <strong>
                      {overallRiskScore === null ? 'No scan data' : `${overallRiskScore}%`}
                    </strong>
                  </div>

                  <div style={{
                    width: '100%',
                    height: '12px',
                    background: 'rgba(255,255,255,0.10)',
                    borderRadius: '20px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${overallRiskScore ?? 0}%`,
                      height: '100%',
                      background: overallRiskLevel === 'Critical'
                        ? '#ef4444'
                        : overallRiskLevel === 'High'
                          ? '#f97316'
                          : overallRiskLevel === 'Medium'
                            ? '#eab308'
                            : '#22c55e',
                      borderRadius: '20px',
                      transition: 'width 0.5s ease'
                    }} />
                  </div>
                </div>

                <p style={{
                  marginTop: '16px',
                  fontSize: '12px',
                  opacity: 0.7
                }}>
                  This score averages severity-classified potential risks from
                  attack path, AI agent and supply chain analysis. Repository
                  and credential findings are shown separately because those
                  scanners do not currently provide severity levels. This is
                  a demo risk assessment, not a confirmed production threat score.
                </p>
              </section>

              <section className="dashboard-grid">

                {[
                  {
                    name: 'Repository Security Scanner',
                    result: scanResult,
                    busy: scanning,
                    error: error,
                    tab: 'Security Scanner',
                    count: scanResult?.total_findings ?? scanResult?.findings?.length
                  },
                  {
                    name: 'Data & Credential Protection',
                    result: credentialResult,
                    busy: credentialScanning,
                    error: credentialError,
                    tab: 'Data Protection',
                    count: credentialResult?.total_findings ?? credentialResult?.findings?.length
                  },
                  {
                    name: 'Attack Path Analysis',
                    result: attackPathResult,
                    busy: attackPathScanning,
                    error: attackPathError,
                    tab: 'Attack Path Analysis',
                    count: attackPathResult?.total_attack_paths
                  },
                  {
                    name: 'AI Agent Security',
                    result: aiAgentResult,
                    busy: aiAgentScanning,
                    error: aiAgentError,
                    tab: 'AI Agent Security',
                    count: aiAgentResult?.total_findings ?? aiAgentResult?.security_findings?.length
                  },
                  {
                    name: 'Software Supply Chain',
                    result: supplyChainResult,
                    busy: supplyChainScanning,
                    error: supplyChainError,
                    tab: 'Supply Chain Security',
                    count: supplyChainResult?.total_vulnerabilities
                  },
                  {
                    name: 'Business Fraud Protection',
                    result: fraudResult,
                    busy: fraudScanning,
                    error: fraudError,
                    tab: 'Fraud Protection',
                    count: fraudResult?.total_findings ?? fraudResult?.findings?.length
                  }
                ].map((module) => (
                  <div className="panel" key={module.name}>
                    <h3>{module.name}</h3>

                    <p>
                      Status:{' '}
                      <strong>
                        {module.busy
                          ? 'Scanning...'
                          : module.error
                            ? 'Error'
                            : module.result?.status || 'Not scanned'}
                      </strong>
                    </p>

                    <p>
                      Findings / Results:{' '}
                      <strong>
                        {module.count ?? (module.result ? 0 : '?')}
                      </strong>
                    </p>

                    {module.error && (
                      <p style={{ color: '#ff7777' }}>
                        {module.error}
                      </p>
                    )}

                    <button
                      className="secondary-button"
                      onClick={() => setActiveTab(module.tab)}
                      style={{ marginTop: '12px' }}
                    >
                      Open Module
                    </button>
                  </div>
                ))}

              </section>

              <section className="panel" style={{ marginTop: '24px' }}>
                <h3>Dashboard Information</h3>
                <p>
                  Dashboard values are populated from the latest scan results
                  available in this session. A dash (?) means that the module
                  has not been scanned yet.
                </p>
                <p>
                  Fraud Protection requires transaction details and is
                  analyzed separately.
                </p>
                <p>
                  Some QuantaCrypt AI modules currently use rule-based or
                  demonstration data. This dashboard does not represent
                  continuous endpoint monitoring.
                </p>
              </section>

            </div>
          )}

          {/* SECURITY SCANNER */}

          {activeTab === 'Security Scanner' && (

            <section className="panel scanner-panel">

              <h2>Repository Security Scanner</h2>
              <p>Gitleaks | Local repository secret detection</p>

              <button
                className="primary-button"
                onClick={runScan}
                disabled={scanning}
              >
                {scanning ? 'Scanning...' : 'Start Security Scan'}
              </button>

              {error && (
                <p className="error-message">{error}</p>
              )}

              {scanResult && (

                <div className="scan-results">

                  <h3>Scan Results</h3>

                  <p>Status: {scanResult.status}</p>
                  <p>Scanner: {scanResult.scanner}</p>
                  <p>Total Findings: {scanResult.total_findings}</p>
                  <p>{scanResult.message}</p>

                  {scanResult.findings?.map((finding, index) => (

                    <div key={index}>
                      {finding.rule} Ã¯Â¿Â½ {finding.file} Ã¯Â¿Â½ Line {finding.line}
                    </div>

                  ))}

                </div>

              )}

            </section>

          )}

          {/* DATA PROTECTION */}

          {activeTab === 'Data Protection' && (

            <section className="panel scanner-panel">

              <h2>Smart Data Exfiltration & Credential Guardian</h2>

              <p>Gitleaks | Local source-code credential detection</p>

              <button
                className="primary-button"
                onClick={runCredentialScan}
                disabled={credentialScanning}
              >
                {credentialScanning
                  ? 'Scanning...'
                  : 'Start Credential Scan'}
              </button>

              {credentialError && (
                <p className="error-message">{credentialError}</p>
              )}

              {credentialResult && (

                <div className="scan-results">

                  <h3>Credential Scan Results</h3>

                  <p>Status: {credentialResult.status}</p>
                  <p>Scanner: {credentialResult.scanner}</p>
                  <p>Total Findings: {credentialResult.total_findings}</p>
                  <p>{credentialResult.message}</p>

                  <p>Scanned Directories:</p>

                  {credentialResult.scanned_directories?.map(directory => (
                    <p key={directory}>Ã¯Â¿Â½ {directory}</p>
                  ))}

                  {credentialResult.findings?.map((finding, index) => (

                    <div key={index}>
                      {finding.rule} Ã¯Â¿Â½ {finding.file} Ã¯Â¿Â½ Line {finding.line}
                    </div>

                  ))}

                </div>

              )}

              <p className="module-note">
                This scan checks the backend and frontend/src source folders.
                It does not currently monitor laptops, endpoints, or live data
                transfers.
              </p>

            </section>

          )}

          {/* ATTACK PATH ANALYSIS */}

          {activeTab === 'Attack Path Analysis' && (

            <section className="panel scanner-panel">

              <h2>Cross-Platform Attack Path Analysis</h2>

              <p>
                Analyze connections between Windows, Linux, servers,
                databases and cloud assets to identify potential attack paths.
              </p>

              <button
                className="primary-button"
                onClick={runAttackPathAnalysis}
                disabled={attackPathScanning}
              >
                {attackPathScanning
                  ? 'Analyzing Attack Paths...'
                  : 'Analyze Attack Paths'}
              </button>

              {attackPathError && (
                <p className="error-message">
                  {attackPathError}
                </p>
              )}

              {attackPathResult && (

                <div className="scan-results">

                  <h3>Attack Path Analysis Results</h3>

                  <p>Status: {attackPathResult.status}</p>
                  <p>Module: {attackPathResult.module}</p>
                  <p>Analysis Type: {attackPathResult.analysis_type}</p>

                  <div className="metrics-grid">

                    <div className="metric-card">
                      <p>Total Assets</p>
                      <h2>{attackPathResult.total_assets ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Total Connections</p>
                      <h2>{attackPathResult.total_connections ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Attack Paths</p>
                      <h2>{attackPathResult.total_attack_paths ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>High Risk Paths</p>
                      <h2>{attackPathResult.high_risk_paths ?? 0}</h2>
                    </div>

                  </div>

                  <h3>Assets</h3>

                  {attackPathResult.assets?.map((asset, index) => (

                    <div className="panel" key={index}>

                      <strong>
                        {asset.name || asset.asset_name || `Asset ${index + 1}`}
                      </strong>

                      <p>
                        Type: {asset.type || asset.platform || 'Not specified'}
                      </p>

                    </div>

                  ))}

                  <h3>Identified Attack Paths</h3>

                  {attackPathResult.attack_paths?.map((path, index) => (

                    <div className="panel" key={index}>

                      <h3>Attack Path {index + 1}</h3>

                      <p>
                        Source: {path.source || path.from || 'Unknown'}
                      </p>

                      <p>
                        Target: {path.target || path.to || 'Unknown'}
                      </p>

                      <p>
                        Risk Level: {path.risk || path.risk_level || 'Unknown'}
                      </p>

                      <p>
                        Risk Score: {path.score ?? path.risk_score ?? 'N/A'}
                      </p>

                    </div>

                  ))}

                  <h3>Security Recommendations</h3>

                  {Array.isArray(attackPathResult.recommendations) ? (

                    attackPathResult.recommendations.map((item, index) => (
                      <p key={index}>Ã¯Â¿Â½ {item}</p>
                    ))

                  ) : (

                    <p>
                      {attackPathResult.recommendation ||
                        'Review access permissions, apply security updates and enforce least-privilege access.'}
                    </p>

                  )}

                  <p className="module-note">
                    Important: This version uses predefined sample assets
                    and rule-based analysis. It does not yet discover actual
                    company networks or predict real-world attacks.
                  </p>

                </div>

              )}

            </section>

          )}

          {/* AI AGENT & SHADOW AI SECURITY */}

          {activeTab === 'AI Agent Security' && (

            <section className="panel scanner-panel">

              <h2>AI Agent & Shadow AI Security</h2>

              <p>
                Discover AI tools, identify unauthorized AI usage,
                assess security risks and review sensitive data exposure.
              </p>

              <button
                className="primary-button"
                onClick={runAiAgentAnalysis}
                disabled={aiAgentScanning}
              >
                {aiAgentScanning
                  ? 'Analyzing AI Tools...'
                  : 'Analyze AI Agent Security'}
              </button>

              {aiAgentError && (
                <p className="error-message">
                  {aiAgentError}
                </p>
              )}

              {aiAgentResult && (

                <div className="scan-results">

                  <h3>AI Agent Security Analysis Results</h3>

                  <p>Status: {aiAgentResult.status}</p>
                  <p>Module: {aiAgentResult.module}</p>
                  <p>Analysis Type: {aiAgentResult.analysis_type}</p>

                  <section className="metrics-grid">

                    <div className="metric-card">
                      <p>Total AI Tools</p>
                      <h2>{aiAgentResult.total_ai_tools ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Approved Tools</p>
                      <h2>{aiAgentResult.approved_tools ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Unauthorized Tools</p>
                      <h2>{aiAgentResult.unauthorized_tools ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>High Risk Tools</p>
                      <h2>{aiAgentResult.high_risk_tools ?? 0}</h2>
                    </div>

                  </section>

                  <h3>AI Tools Inventory</h3>

                  {aiAgentResult.ai_tools?.map((tool, index) => (

                    <div className="panel" key={index}>

                      <h3>{tool.name}</h3>

                      <p>Category: {tool.category}</p>

                      <p>
                        Approval Status: {tool.approval_status}
                      </p>

                      <p>Data Access: {tool.data_access}</p>

                      <p>
                        Risk Level: {tool.risk_level}
                      </p>

                    </div>

                  ))}

                  <h3>Security Findings</h3>

                  {aiAgentResult.security_findings?.length > 0 ? (

                    aiAgentResult.security_findings.map((finding, index) => (

                      <div className="panel" key={index}>

                        <h3>{finding.tool}</h3>

                        <p>Issue: {finding.issue}</p>

                        <p>Risk Level: {finding.risk_level}</p>

                        <p>Risk Score: {finding.risk_score}</p>

                        <p>Data Access: {finding.data_access}</p>

                      </div>

                    ))

                  ) : (

                    <p>No security findings detected.</p>

                  )}

                  <h3>Security Recommendations</h3>

                  {aiAgentResult.recommendations?.map((item, index) => (
                    <p key={index}>Ã¯Â¿Â½ {item}</p>
                  ))}

                  <p className="module-note">
                    Important: This version uses predefined sample AI tools
                    and rule-based analysis. It does not perform live device
                    discovery, network monitoring or real-time Shadow AI detection.
                  </p>

                </div>

              )}

            </section>

          )}

          {/* FEATURE 4: SOFTWARE SUPPLY CHAIN PROTECTION */}

          {activeTab === 'Supply Chain Security' && (

            <section className="panel scanner-panel">

              <h2>Software Supply Chain Protection</h2>

              <p>
                Analyze software dependencies, identify known vulnerabilities,
                review outdated packages and assess dependency security risks.
              </p>

              <button
                className="primary-button"
                onClick={runSupplyChainAnalysis}
                disabled={supplyChainScanning}
              >
                {supplyChainScanning
                  ? 'Analyzing Dependencies...'
                  : 'Run Dependency Security Scan'}
              </button>

              {supplyChainError && (
                <p className="error-message">
                  {supplyChainError}
                </p>
              )}

              {supplyChainResult && (

                <div className="scan-results">

                  <h3>Supply Chain Security Results</h3>

                  <p>Status: {supplyChainResult.status}</p>
                  <p>Module: {supplyChainResult.module}</p>
                  <p>Analysis Type: {supplyChainResult.analysis_type}</p>
                  <p>Scan Time: {supplyChainResult.scan_time}</p>

                  {/* DEPENDENCY METRICS */}

                  <section className="metrics-grid">

                    <div className="metric-card">
                      <p>Total Dependencies</p>
                      <h2>{supplyChainResult.total_dependencies ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Direct Dependencies</p>
                      <h2>{supplyChainResult.direct_dependencies ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Total Vulnerabilities</p>
                      <h2>{supplyChainResult.total_vulnerabilities ?? 0}</h2>
                    </div>

                    <div className="metric-card">
                      <p>Outdated Packages</p>
                      <h2>{supplyChainResult.total_outdated_packages ?? 0}</h2>
                    </div>

                  </section>

                  {/* VULNERABILITY SEVERITY */}

                  <h3>Vulnerability Severity</h3>

                  <section className="metrics-grid">

                    {[
                      ['Critical', 'critical'],
                      ['High', 'high'],
                      ['Moderate', 'moderate'],
                      ['Low', 'low'],
                      ['Info', 'info']
                    ].map(([label, key]) => (

                      <div className="metric-card" key={key}>
                        <p>{label}</p>
                        <h2>
                          {supplyChainResult.vulnerability_counts?.[key] ?? 0}
                        </h2>
                      </div>

                    ))}

                  </section>

                  {/* VULNERABILITY DETAILS */}

                  <h3>Detected Vulnerabilities</h3>

                  {supplyChainResult.vulnerabilities?.length > 0 ? (

                    supplyChainResult.vulnerabilities.map((item, index) => (

                      <div className="panel" key={`${item.package}-${index}`}>

                        <h3>{item.package}</h3>

                        <p>Severity: {item.severity}</p>

                        <p>
                          Direct Dependency: {item.is_direct ? 'Yes' : 'No'}
                        </p>

                        <p>Affected Range: {item.affected_range}</p>

                        <p>
                          Fix Available: {item.fix_available ? 'Yes' : 'No'}
                        </p>

                      </div>

                    ))

                  ) : (

                    <p>No known vulnerabilities reported by npm audit.</p>

                  )}

                  {/* OUTDATED PACKAGES */}

                  <h3>Outdated Packages</h3>

                  {supplyChainResult.outdated_packages?.length > 0 ? (

                    <div className="table-wrapper">

                      <table>

                        <thead>
                          <tr>
                            <th>PACKAGE</th>
                            <th>CURRENT</th>
                            <th>WANTED</th>
                            <th>LATEST</th>
                          </tr>
                        </thead>

                        <tbody>

                          {supplyChainResult.outdated_packages.map((item, index) => (

                            <tr key={`${item.package}-${index}`}>
                              <td>{item.package}</td>
                              <td>{item.current}</td>
                              <td>{item.wanted}</td>
                              <td>{item.latest}</td>
                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  ) : (

                    <p>No outdated packages detected.</p>

                  )}

                  {/* DEPENDENCY INVENTORY */}

                  <h3>Dependency Inventory</h3>

                  <p>
                    Total listed dependencies: {supplyChainResult.dependency_inventory?.length ?? 0}
                  </p>

                  {supplyChainResult.dependency_inventory?.length > 0 && (

                    <div className="table-wrapper">

                      <table>

                        <thead>
                          <tr>
                            <th>PACKAGE</th>
                            <th>VERSION</th>
                            <th>LICENSE</th>
                            <th>TYPE</th>
                          </tr>
                        </thead>

                        <tbody>

                          {supplyChainResult.dependency_inventory.map((item, index) => (

                            <tr key={`${item.name}-${index}`}>
                              <td>{item.name}</td>
                              <td>{item.version}</td>
                              <td>{item.license}</td>
                              <td>{item.direct ? 'Direct' : 'Transitive'}</td>
                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  )}

                  {/* SECURITY RECOMMENDATIONS */}

                  <h3>Security Recommendations</h3>

                  {supplyChainResult.recommendations?.map((item, index) => (
                    <p key={index}>Ã¯Â¿Â½ {item}</p>
                  ))}

                  {/* SCAN ERRORS */}

                  {supplyChainResult.audit_error && (
                    <p className="error-message">
                      Audit Error: {supplyChainResult.audit_error}
                    </p>
                  )}

                  {supplyChainResult.outdated_scan_error && (
                    <p className="error-message">
                      Outdated Scan Error: {supplyChainResult.outdated_scan_error}
                    </p>
                  )}

                  <p className="module-note">
                    Important: This version scans the frontend npm dependency
                    lockfile. It does not yet scan Python dependencies,
                    operating systems or external infrastructure.
                    Current vulnerability information requires network access.
                  </p>

                </div>

              )}

            </section>

          )}

          {/* OTHER PLANNED MODULES */}

          
          {activeTab === 'Fraud Protection' && (
            <section className="panel scanner-panel">
              <h2>Deepfake & Business Fraud Protection</h2>
              <p>
                Analyze suspicious invoices, payment requests, sender domains
                and unusual business transactions.
              </p>

              <div className="module-note">
                MVP analysis uses rule-based risk checks. It does not currently
                perform deepfake image, audio or video detection.
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '16px',
                marginTop: '20px'
              }}>
                <label>
                  Transaction Type
                  <select
                    value={fraudForm.transaction_type}
                    onChange={e => setFraudForm({...fraudForm, transaction_type: e.target.value})}
                  >
                    <option value="invoice">Invoice</option>
                    <option value="payment">Payment Request</option>
                    <option value="vendor">Vendor Request</option>
                  </select>
                </label>

                <label>
                  Company Name
                  <input
                    value={fraudForm.claimed_company}
                    onChange={e => setFraudForm({...fraudForm, claimed_company: e.target.value})}
                    placeholder="ABC Technologies"
                  />
                </label>

                <label>
                  Sender Email
                  <input
                    value={fraudForm.sender_email}
                    onChange={e => setFraudForm({...fraudForm, sender_email: e.target.value})}
                    placeholder="billing@example.com"
                  />
                </label>

                <label>
                  Sender Domain
                  <input
                    value={fraudForm.sender_domain}
                    onChange={e => setFraudForm({...fraudForm, sender_domain: e.target.value})}
                    placeholder="example.com"
                  />
                </label>

                <label>
                  Known Company Domain
                  <input
                    value={fraudForm.known_company_domain}
                    onChange={e => setFraudForm({...fraudForm, known_company_domain: e.target.value})}
                    placeholder="company.com"
                  />
                </label>

                <label>
                  Invoice Number
                  <input
                    value={fraudForm.invoice_number}
                    onChange={e => setFraudForm({...fraudForm, invoice_number: e.target.value})}
                    placeholder="INV-2026-001"
                  />
                </label>

                <label>
                  Transaction Amount
                  <input
                    type="number"
                    min="0"
                    value={fraudForm.amount}
                    onChange={e => setFraudForm({...fraudForm, amount: e.target.value})}
                  />
                </label>

                <label>
                  Currency
                  <select
                    value={fraudForm.currency}
                    onChange={e => setFraudForm({...fraudForm, currency: e.target.value})}
                  >
                    <option value="INR">INR</option>
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                  </select>
                </label>

                <label>
                  Attachment Extension
                  <select
                    value={fraudForm.attachment_extension}
                    onChange={e => setFraudForm({...fraudForm, attachment_extension: e.target.value})}
                  >
                    <option value=".pdf">.pdf</option>
                    <option value=".docx">.docx</option>
                    <option value=".xlsx">.xlsx</option>
                    <option value=".exe">.exe</option>
                    <option value=".js">.js</option>
                    <option value=".bat">.bat</option>
                    <option value=".ps1">.ps1</option>
                    <option value=".vbs">.vbs</option>
                  </select>
                </label>
              </div>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '18px',
                marginTop: '20px'
              }}>
                <label>
                  <input
                    type="checkbox"
                    checked={fraudForm.urgent_payment}
                    onChange={e => setFraudForm({...fraudForm, urgent_payment: e.target.checked})}
                  />
                  Urgent payment requested
                </label>

                <label>
                  <input
                    type="checkbox"
                    checked={fraudForm.bank_account_changed}
                    onChange={e => setFraudForm({...fraudForm, bank_account_changed: e.target.checked})}
                  />
                  Bank account recently changed
                </label>

                <label>
                  <input
                    type="checkbox"
                    checked={fraudForm.unusual_request}
                    onChange={e => setFraudForm({...fraudForm, unusual_request: e.target.checked})}
                  />
                  Unusual business request
                </label>
              </div>

              <button
                className="primary-button"
                onClick={runFraudAnalysis}
                disabled={fraudScanning}
                style={{ marginTop: '22px' }}
              >
                {fraudScanning ? 'Analyzing Transaction...' : 'Analyze Business Fraud Risk'}
              </button>

              {fraudError && (
                <div className="error-message" style={{ marginTop: '16px' }}>
                  {fraudError}
                </div>
              )}

              {fraudResult && (
                <div className="scan-results" style={{ marginTop: '24px' }}>
                  <h3>Business Fraud Analysis Results</h3>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '14px',
                    margin: '18px 0'
                  }}>
                    <div className="metric-card">
                      <span>Risk Score</span>
                      <h2>{fraudResult.risk_score ?? 0}/100</h2>
                    </div>

                    <div className="metric-card">
                      <span>Risk Level</span>
                      <h2>{fraudResult.risk_level || 'Unknown'}</h2>
                    </div>

                    <div className="metric-card">
                      <span>Decision</span>
                      <h2>{fraudResult.decision || 'Review'}</h2>
                    </div>

                    <div className="metric-card">
                      <span>Findings</span>
                      <h2>{fraudResult.total_findings ?? (fraudResult.findings || []).length}</h2>
                    </div>
                  </div>

                  <h3>Security Findings</h3>
                  {(fraudResult.findings || []).length > 0 ? (
                    <ul>
                      {fraudResult.findings.map((finding, index) => (
                        <li key={index} style={{ marginBottom: '10px' }}>
                          {typeof finding === 'string'
                            ? finding
                            : `${finding.title || finding.type || 'Finding'}: ${finding.description || finding.message || JSON.stringify(finding)}`}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No suspicious indicators were reported.</p>
                  )}

                  <h3>Recommendations</h3>
                  {(fraudResult.recommendations || []).length > 0 ? (
                    <ul>
                      {fraudResult.recommendations.map((item, index) => (
                        <li key={index} style={{ marginBottom: '8px' }}>
                          {typeof item === 'string' ? item : JSON.stringify(item)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No additional recommendations returned.</p>
                  )}

                  <p className="module-note">
                    {fraudResult.disclaimer || 'This is a rule-based risk assessment, not proof of fraud. Verify payment requests independently.'}
                  </p>
                </div>
              )}
            </section>
          )}

          {activeTab === 'Voice Security Assistant' && (
            <section className="panel" style={{ marginBottom: '24px' }}>
              <div style={{ marginBottom: '22px' }}>
                <h2>CYBERSHIELD AI - Voice Security Assistant</h2>
                <p>
                  Create security incident briefings, review risks and record
                  authorized response approvals.
                </p>
                <span className="environment-badge">
                  INCIDENT RESPONSE
                </span>
              </div>

              <form onSubmit={createVoiceIncident}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '16px'
                }}>
                  <label>
                    Incident Title
                    <input
                      required
                      value={voiceIncidentForm.title}
                      onChange={e => setVoiceIncidentForm({
                        ...voiceIncidentForm,
                        title: e.target.value
                      })}
                      placeholder="Suspicious GitHub Login"
                    />
                  </label>

                  <label>
                    Incident Source
                    <select
                      value={voiceIncidentForm.source}
                      onChange={e => setVoiceIncidentForm({
                        ...voiceIncidentForm,
                        source: e.target.value
                      })}
                    >
                      <option>GitHub</option>
                      <option>Cloudflare</option>
                      <option>Microsoft Defender</option>
                      <option>Employee Report</option>
                      <option>Other</option>
                    </select>
                  </label>

                  <label>
                    Affected Asset
                    <input
                      required
                      value={voiceIncidentForm.affected_asset}
                      onChange={e => setVoiceIncidentForm({
                        ...voiceIncidentForm,
                        affected_asset: e.target.value
                      })}
                      placeholder="Employee GitHub Account"
                    />
                  </label>

                  <label>
                    Severity
                    <select
                      value={voiceIncidentForm.severity}
                      onChange={e => setVoiceIncidentForm({
                        ...voiceIncidentForm,
                        severity: e.target.value
                      })}
                    >
                      <option>Low</option>
                      <option>Medium</option>
                      <option>High</option>
                      <option>Critical</option>
                    </select>
                  </label>
                </div>

                <label style={{ display: 'block', marginTop: '18px' }}>
                  Incident Description
                  <textarea
                    required
                    rows="4"
                    value={voiceIncidentForm.description}
                    onChange={e => setVoiceIncidentForm({
                      ...voiceIncidentForm,
                      description: e.target.value
                    })}
                    placeholder="Describe the suspicious activity..."
                  />
                </label>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={voiceIncidentLoading}
                  style={{ marginTop: '18px' }}
                >
                  {voiceIncidentLoading
                    ? 'Generating Briefing...'
                    : 'Generate Security Briefing'}
                </button>
              </form>

              {voiceIncidentError && (
                <p style={{ color: '#ff7777', marginTop: '16px' }}>
                  {voiceIncidentError}
                </p>
              )}

              {voiceIncident && (
                <div style={{
                  marginTop: '28px',
                  padding: '22px',
                  borderRadius: '12px',
                  border: '1px solid rgba(120, 140, 255, 0.35)'
                }}>
                  <h3>Security Incident Briefing</h3>

                  <p>
                    <strong>Incident ID:</strong> {voiceIncident.incident_id}
                  </p>
                  <p>
                    <strong>Title:</strong> {voiceIncident.title}
                  </p>
                  <p>
                    <strong>Severity:</strong> {voiceIncident.severity}
                  </p>
                  <p>
                    <strong>Risk Assessment:</strong>{' '}
                    {voiceIncident.risk_assessment}
                  </p>
                  <p>
                    <strong>Potential Impact:</strong>{' '}
                    {voiceIncident.potential_impact}
                  </p>

                  <h4>Recommended Actions</h4>
                  <ul>
                    {(voiceIncident.recommended_actions || []).map(
                      (action, index) => (
                        <li key={index} style={{ marginBottom: '8px' }}>
                          {typeof action === 'string'
                            ? action
                            : JSON.stringify(action)}
                        </li>
                      )
                    )}
                  </ul>

                  <div style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap',
                    marginTop: '20px'
                  }}>
                    <button
                      type="button"
                      className="primary-button"
                      onClick={speakVoiceBriefing}
                    >
                      Speak Briefing
                    </button>

                    <button
                      type="button"
                      className="secondary-button"
                      onClick={stopVoiceBriefing}
                    >
                      Stop Voice
                    </button>
                  </div>

                  <div style={{
                    marginTop: '24px',
                    padding: '16px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.04)'
                  }}>
                    <h4>Authorized Response Approval</h4>
                    <p>
                      Status: {voiceApprovalStatus?.status || voiceIncident.status}
                    </p>

                    <label style={{ display: 'block', marginBottom: '14px' }}>
                      Approved By
                      <input
                        value={voiceApprovedBy}
                        onChange={e => setVoiceApprovedBy(e.target.value)}
                        required
                      />
                    </label>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={approveVoiceIncident}
                      disabled={voiceApprovalLoading || !!voiceApprovalStatus}
                    >
                      {voiceApprovalLoading
                        ? 'Recording Approval...'
                        : voiceApprovalStatus
                          ? 'Approval Recorded'
                          : 'Approve: Notify Security Team'}
                    </button>

                    {voiceApprovalStatus && (
                      <p style={{ marginTop: '14px' }}>
                        {voiceApprovalStatus.message}
                      </p>
                    )}
                  </div>

                  <p className="module-note" style={{ marginTop: '20px' }}>
                    {voiceIncident.note ||
                      'Rule-based incident briefing. Approval is recorded only; no automatic security action or phone call is performed.'}
                  </p>
                </div>
              )}
            </section>
          )}

          {activeTab !== 'Overview' &&
            activeTab !== 'Security Scanner' &&
            activeTab !== 'Data Protection' &&
            activeTab !== 'Attack Path Analysis' &&
            activeTab !== 'AI Agent Security' &&
            activeTab !== 'Supply Chain Security' &&
          activeTab !== 'Fraud Protection' &&
            activeTab !== 'Voice Security Assistant' && (

              <section className="panel coming-soon">

                <h2>{activeTab}</h2>

                <p>
                  This security module is planned for upcoming development.
                </p>

                <span>MODULE PLANNED</span>

              </section>

            )}

          <Analytics />
          <footer className="page-footer">
            Copyright &copy; 2026 QuantaCrypt AI | Enterprise Security Platform
          </footer>

        </div>

      </main>

    </div>
  )
}

export default App
