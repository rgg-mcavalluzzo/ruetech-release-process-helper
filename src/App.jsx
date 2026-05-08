import { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Copy,
  Info,
  AlertTriangle,
  GitBranch,
  Rocket,
  Terminal,
  Monitor
} from 'lucide-react';

const Step = ({ id, title, children, slackMessage, link, isCompleted, onToggle, onCopy }) => {
  return (
    <div className={`border rounded-lg mb-4 p-4 transition-colors ${isCompleted ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200 shadow-sm'}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(id)}
          className="mt-1 focus:outline-none"
        >
          {isCompleted ? (
            <CheckCircle2 className="w-6 h-6 text-green-500 fill-green-50" />
          ) : (
            <Circle className="w-6 h-6 text-gray-300" />
          )}
        </button>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-2">
            <h3 className={`font-semibold text-lg ${isCompleted ? 'text-green-700 line-through' : 'text-gray-800'}`}>
              {title}
            </h3>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
              >
                <ExternalLink className="w-4 h-4" /> Open Link
              </a>
            )}
          </div>
          <div className={`text-gray-600 text-sm ${isCompleted ? 'opacity-50' : ''}`}>
            {children}
          </div>
          {slackMessage && !isCompleted && (
            <div className="mt-3 p-3 bg-gray-50 rounded border border-gray-200 font-mono text-sm relative group">
              <div className="text-xs uppercase text-gray-400 mb-1">Slack Message</div>
              <div className="whitespace-pre-wrap">{slackMessage}</div>
              <button
                onClick={() => onCopy(slackMessage)}
                className="absolute top-2 right-2 p-2 bg-white border rounded shadow-sm hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Copy className="w-4 h-4" /> Copy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({ title, icon: Icon }) => (
  <div className="flex items-center gap-2 mb-6 mt-8 border-b pb-2 border-gray-200">
    <Icon className="w-6 h-6 text-indigo-600" />
    <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
  </div>
);

const ReleaseHelper = () => {
  // --- State for User Inputs ---
  const [prLink, setPrLink] = useState('');
  const [prSummary, setPrSummary] = useState('');
  const [migrationNumber, setMigrationNumber] = useState('');
  const [version, setVersion] = useState('');
  const [releaseNotes, setReleaseNotes] = useState('');
  const [jenkinsVersion, setJenkinsVersion] = useState('');
  const [liveVersion, setLiveVersion] = useState('');

  // --- State for Checklist ---
  const [completedSteps, setCompletedSteps] = useState({});
  const [activeTab, setActiveTab] = useState('prod'); // 'prod', 'migrations', 'pre-prod'

  // --- Helper: Copy to Clipboard ---
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const toggleStep = (id) => {
    setCompletedSteps(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans text-gray-900">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <Rocket className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">RueTech Release</h1>
          </div>
          <nav className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {['prod', 'migrations', 'pre-prod'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-white shadow-sm text-indigo-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-8">
        {/* --- Setup Inputs --- */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-500" />
            Initial Setup
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">PR Link</label>
              <input
                type="text"
                value={prLink}
                onChange={(e) => setPrLink(e.target.value)}
                placeholder="https://github.com/RueLaLa/ruetech/pull/..."
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Short Summary</label>
              <input
                type="text"
                value={prSummary}
                onChange={(e) => setPrSummary(e.target.value)}
                placeholder="Fixed bug in checkout flow"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Release Version (vYYYY.MM.DD.N)</label>
              <input
                type="text"
                value={version}
                onChange={(e) => setVersion(e.target.value)}
                placeholder="v2026.04.23.1"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Jenkins Version (4.0.XXXX)</label>
              <input
                type="text"
                value={jenkinsVersion}
                onChange={(e) => setJenkinsVersion(e.target.value)}
                placeholder="4.0.1234"
                className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            {activeTab === 'prod' && (
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Auto-generated Release Notes</label>
                <textarea
                  value={releaseNotes}
                  onChange={(e) => setReleaseNotes(e.target.value)}
                  placeholder="Paste auto-generated notes here..."
                  className="w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none h-20"
                />
              </div>
            )}
            <div className="md:col-span-2 bg-blue-50 p-4 rounded-lg flex gap-3">
              <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <strong>Pre-flight check:</strong> Ticket vetted, QA'd, PR approved. Deploy window: 9am–4pm M–Th, 9am–12pm Fri.
                Diff <code>latest release tag</code> vs <code>main HEAD</code>.
              </div>
            </div>
          </div>
        </div>

        {activeTab === 'prod' && (
          <>
            <SectionHeader title="1. Merge and Build" icon={GitBranch} />
            <Step
              id="coord_merge"
              title="Coordinate on merge"
              slackMessage={`${prLink}\n${prSummary}`}
              isCompleted={completedSteps['coord_merge']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Post in #releases-web with your PR link and summary.
            </Step>

            <Step
              id="migration_claim"
              title="Claim Migration (if applicable)"
              isCompleted={completedSteps['migration_claim']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              <div className="mb-2">If your PR includes a migration, enter the number below to generate the warning:</div>
              <input
                type="text"
                value={migrationNumber}
                onChange={(e) => setMigrationNumber(e.target.value)}
                placeholder="Migration NUMBER"
                className="p-1 border rounded text-xs mb-2"
              />
              {migrationNumber && (
                <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded font-mono text-xs relative group">
                  <div className="text-red-800 font-bold">:redsiren: Migration {migrationNumber} has been claimed (heads up @rgg-qa @web-dev-pride)</div>
                  <button
                    onClick={() => copyToClipboard(`:redsiren: Migration ${migrationNumber} has been claimed (heads up @rgg-qa @web-dev-pride)`)}
                    className="absolute top-1 right-1 p-1 bg-white border rounded shadow-sm hover:bg-gray-50"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
              )}
            </Step>

            <Step
              id="merge_main"
              title="Merge into main"
              isCompleted={completedSteps['merge_main']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Actually click the merge button in GitHub!
            </Step>

            <SectionHeader title="2. Prepare Release" icon={Monitor} />
            <Step
              id="create_release"
              title="Create new release in GitHub"
              link="http://github.com/RueLaLa/ruetech/releases/new"
              isCompleted={completedSteps['create_release']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Set tag: <code className="bg-gray-200">{version || 'vYYYY.MM.DD.N'}</code> targeting <code>main</code>.
              Click <strong>Auto-generate release notes</strong>. Verify diff.
            </Step>

            <Step
              id="post_release_web"
              title="Post in #releases-web"
              slackMessage={`Release \`${version}\` — https://github.com/RueLaLa/ruetech/releases/tag/${version}\n${releaseNotes}`}
              isCompleted={completedSteps['post_release_web']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Share the release link and the summary notes.
            </Step>

            <Step
              id="build_jenkins"
              title="Build via Jenkins"
              link="https://jenkins.ruelala.com/job/BUILD_RUETECH_4.0.X"
              isCompleted={completedSteps['build_jenkins']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Run <code className="bg-gray-200">BUILD_RUETECH_4.0.X</code> with BRANCH_NAME = <code className="bg-gray-200">{version || 'your tag'}</code>
            </Step>

            <SectionHeader title="3. Pre-prod Deploy" icon={Terminal} />
            <Step
              id="per_start"
              title="Post in #per"
              slackMessage="Deploying ruetech to orca"
              isCompleted={completedSteps['per_start']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Announce deployment to pre-prod.
            </Step>

            <Step
              id="preprod_trigger"
              title="Run Pre-prod Deploy"
              link="https://jenkins.ruelala.com/job/TRIGGER_DEPLOY_AND_SMOKETESTS"
              isCompleted={completedSteps['preprod_trigger']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Run <code className="bg-gray-200">TRIGGER_DEPLOY_AND_SMOKETESTS</code> with VERSION=<code className="bg-gray-200">{jenkinsVersion || '4.0.XXXX'}</code> and FLEET=orca
            </Step>

            <Step
              id="preprod_verify"
              title="Verify Smoketests & DataDog"
              isCompleted={completedSteps['preprod_verify']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Wait for suites in #orca-notifications. Check DataDog for anomalies.
            </Step>

            <Step
              id="per_done"
              title="Post done in #per"
              slackMessage="Done with ruetech here"
              isCompleted={completedSteps['per_done']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Announce completion.
            </Step>

            <SectionHeader title="4. Prod Deploy" icon={Rocket} />
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Current Live Version (from /version2 for rollback)</label>
              <input
                type="text"
                value={liveVersion}
                onChange={(e) => setLiveVersion(e.target.value)}
                placeholder="4.0.XXXX"
                className="w-full p-2 border rounded-md"
              />
            </div>
            <Step
              id="prod_announce"
              title="Post in #deploys"
              slackMessage={`Deploying to prod: https://github.com/RueLaLa/ruetech/releases/tag/${version}\n(Current version: ${liveVersion || 'unknown'})`}
              isCompleted={completedSteps['prod_announce']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Announce prod deployment.
            </Step>

            <Step
              id="prod_trigger"
              title="Run Prod Deploy"
              link="https://jenkins.ruelala.com/job/TRIGGER_DEPLOY_AND_SMOKETESTS"
              isCompleted={completedSteps['prod_trigger']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Run <code className="bg-gray-200">TRIGGER_DEPLOY_AND_SMOKETESTS</code> with VERSION=<code className="bg-gray-200">{jenkinsVersion || '4.0.XXXX'}</code>, FLEET=goat, and PRODUCTION_DEPLOY=true
            </Step>

            <Step
              id="prod_verify"
              title="Verify Smoketests & DataDog"
              isCompleted={completedSteps['prod_verify']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Wait for suites in #goat-notifications. Check DataDog for anomalies.
            </Step>

            <Step
              id="prod_done"
              title="Post done in #deploys"
              slackMessage="Deploy complete"
              isCompleted={completedSteps['prod_done']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Announce completion in #deploys.
            </Step>

            <Step
              id="prod_deploy_final"
              title="Post in #prod-deploy"
              slackMessage={`Release \`${version}\` — https://github.com/RueLaLa/ruetech/releases/tag/${version}\n\n${releaseNotes}`}
              isCompleted={completedSteps['prod_deploy_final']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Final notification in #prod-deploy with notes.
            </Step>

            <SectionHeader title="5. Post-deploy" icon={Monitor} />
            <Step
              id="monitor"
              title="Monitor for 1 hour"
              isCompleted={completedSteps['monitor']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Watch #deploys, #prod, #storefront-alerts, and #critical-situations.
            </Step>
            <Step
              id="comm_channels"
              title="Communicate to other channels"
              isCompleted={completedSteps['comm_channels']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Post short descriptions in #StoreFront and #StoreManager if user-impacting.
            </Step>
          </>
        )}

        {activeTab === 'migrations' && (
          <>
            <SectionHeader title="Testing Migrations" icon={AlertTriangle} />
            <Step
              id="migrate_deploy"
              title="Deploy main back to environment"
              isCompleted={completedSteps['migrate_deploy']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              After testing your branch, deploy main and watch notifications.
            </Step>
            <Step
              id="migrate_fail"
              title="If it fails: Clean up"
              isCompleted={completedSteps['migrate_fail']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              <ol className="list-decimal ml-5 space-y-2">
                <li>Follow Deploy Failure Recovery.</li>
                <li>Run <code className="bg-gray-100">TRIGGER_PREDEPLOY_RECOVERY</code> with failed build number.</li>
                <li>Manually clean up failed migration.</li>
                <li>Deploy main again and confirm success.</li>
              </ol>
            </Step>
          </>
        )}

        {activeTab === 'pre-prod' && (
          <>
            <SectionHeader title="Pre-prod Only Deploy" icon={Terminal} />
            <Step
              id="check_fleet"
              title="Check fleet Slack channel"
              isCompleted={completedSteps['check_fleet']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Verify no one else is testing in #hawk, #bear, or #per.
            </Step>
            <Step
              id="build_preprod"
              title="Build branch via Jenkins"
              isCompleted={completedSteps['build_preprod']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Run <code className="bg-gray-100">BUILD_RUETECH_4.0.X</code>.
            </Step>
            <Step
              id="announce_preprod"
              title="Announce in fleet channel"
              slackMessage="Deploying ruetech here"
              isCompleted={completedSteps['announce_preprod']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Post "Deploying ruetech here".
            </Step>
            <Step
              id="trigger_preprod"
              title="Run Deploy"
              isCompleted={completedSteps['trigger_preprod']}
              onToggle={toggleStep}
              onCopy={copyToClipboard}
            >
              Run <code className="bg-gray-200">TRIGGER_DEPLOY_AND_SMOKETESTS</code> with VERSION=<code className="bg-gray-200">{jenkinsVersion || '4.0.XXXX'}</code> and target FLEET.
            </Step>
          </>
        )}

        {/* --- Helpful Links --- */}
        <div className="mt-12 bg-indigo-900 text-white rounded-xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <ExternalLink className="w-6 h-6" />
            Helpful Links
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: 'RueTech Overview Dashboard', url: '#' },
              { name: 'StoreFront On-Call Cheat Sheet', url: '#' },
              { name: 'Live Ruetech Version', url: 'https://www.ruelala.com/health/versions' },
              { name: 'DataDog — Fleet Vitals', url: '#' },
              { name: 'DataDog — APM Live Traces', url: '#' },
              { name: 'DataDog — RueTech Overview', url: '#' },
              { name: 'DataDog — Storefront Product Indexer', url: '#' },
            ].map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 bg-indigo-800/50 hover:bg-indigo-800 rounded-lg transition-colors border border-indigo-700"
              >
                <span>{link.name}</span>
                <ExternalLink className="w-4 h-4 opacity-50" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 p-6 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 text-center">
          <h3 className="font-bold text-gray-500 uppercase tracking-widest text-xs mb-2 text-center">Deploy Failure?</h3>
          <p className="text-gray-600 mb-4">Follow directions at <a href="#" className="text-indigo-600 underline">Deploy Failure Recovery</a> and ask for help in <span className="font-mono bg-gray-200 px-1 rounded">#storefront</span>.</p>
        </div>
      </main>

      <footer className="mt-20 border-t border-gray-200 py-10 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-500 text-sm">
          RueTech Release Helper • One change, one deploy.
        </div>
      </footer>
    </div>
  );
};

export default ReleaseHelper;
