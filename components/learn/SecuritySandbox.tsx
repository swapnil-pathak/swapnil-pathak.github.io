'use client'

import {
  JwtTamperSandbox,
  LdapInjectionSandbox,
  PasskeyOriginSandbox,
  ProtocolPicker,
  RedirectUriSandbox,
  SamlXswSandbox,
  SessionFixationSandbox,
} from './SandboxesPartA'
import {
  AgentInjectionSandbox,
  BolaApiSandbox,
  DevicePhishingSandbox,
  HmacSignerSandbox,
  IamPolicySandbox,
  MtlsHandshakeSandbox,
} from './SandboxesPartB'
import {
  CachePoisonSandbox,
  ProxySmuggleSandbox,
  RateLimitBypassSandbox,
  SchemaBoundarySandbox,
  SysRiskPickerSandbox,
  TenantIsolationSandbox,
  UploadSsrfSandbox,
} from './SysDesignSandboxesA'
import {
  AuditRedactionSandbox,
  EastWestMeshSandbox,
  EnvelopeKmsSandbox,
  RaceConditionSandbox,
  RagAgentGateSandbox,
  WebhookQueueSandbox,
} from './SysDesignSandboxesB'
import {
  CredHygieneSandbox,
  HostPrivescSandbox,
  PentestPhasePickerSandbox,
  TransportScanSandbox,
  VhostEnumSandbox,
  WebFootholdSandbox,
} from './PentestSandboxesA'
import {
  AdAttackPathSandbox,
  AiMcpAuditSandbox,
  AiOpsecSandbox,
  CloudContainerSandbox,
  PivotDistributedSandbox,
  ReportGraderSandbox,
} from './PentestSandboxesB'
import {
  BofBugPickerSandbox,
  BofHeapIntSandbox,
  BofMitigationsSandbox,
  BofModernDefenseSandbox,
  BofOverflowStepperSandbox,
  BofRopCfiSandbox,
  BofStackLayoutSandbox,
} from './BofSandboxes'

export type SandboxMode =
  | 'protocol-picker'
  | 'ldap-injection'
  | 'saml-xsw'
  | 'redirect-uri'
  | 'jwt-tamper'
  | 'session-fixation'
  | 'passkey-origin'
  | 'hmac-signer'
  | 'mtls-handshake'
  | 'iam-policy'
  | 'device-phishing'
  | 'bola-api'
  | 'agent-injection'
  | 'sys-risk-picker'
  | 'proxy-smuggle'
  | 'cache-poison'
  | 'rate-limit-bypass'
  | 'tenant-isolation'
  | 'schema-boundary'
  | 'upload-ssrf'
  | 'webhook-queue'
  | 'east-west-mesh'
  | 'envelope-kms'
  | 'race-condition'
  | 'audit-redaction'
  | 'rag-agent-gate'
  | 'pentest-phase-picker'
  | 'transport-scan'
  | 'vhost-enum'
  | 'web-foothold'
  | 'cred-hygiene'
  | 'host-privesc'
  | 'ad-attack-path'
  | 'pivot-distributed'
  | 'cloud-container'
  | 'ai-mcp-audit'
  | 'ai-opsec'
  | 'report-grader'
  | 'bof-bug-picker'
  | 'bof-stack-layout'
  | 'bof-overflow-stepper'
  | 'bof-mitigations'
  | 'bof-rop-cfi'
  | 'bof-heap-int'
  | 'bof-modern-defense'

export function SecuritySandbox({ mode }: { mode: SandboxMode }) {
  switch (mode) {
    case 'protocol-picker':
      return <ProtocolPicker />
    case 'ldap-injection':
      return <LdapInjectionSandbox />
    case 'saml-xsw':
      return <SamlXswSandbox />
    case 'redirect-uri':
      return <RedirectUriSandbox />
    case 'jwt-tamper':
      return <JwtTamperSandbox />
    case 'session-fixation':
      return <SessionFixationSandbox />
    case 'passkey-origin':
      return <PasskeyOriginSandbox />
    case 'hmac-signer':
      return <HmacSignerSandbox />
    case 'mtls-handshake':
      return <MtlsHandshakeSandbox />
    case 'iam-policy':
      return <IamPolicySandbox />
    case 'device-phishing':
      return <DevicePhishingSandbox />
    case 'bola-api':
      return <BolaApiSandbox />
    case 'agent-injection':
      return <AgentInjectionSandbox />
    case 'sys-risk-picker':
      return <SysRiskPickerSandbox />
    case 'proxy-smuggle':
      return <ProxySmuggleSandbox />
    case 'cache-poison':
      return <CachePoisonSandbox />
    case 'rate-limit-bypass':
      return <RateLimitBypassSandbox />
    case 'tenant-isolation':
      return <TenantIsolationSandbox />
    case 'schema-boundary':
      return <SchemaBoundarySandbox />
    case 'upload-ssrf':
      return <UploadSsrfSandbox />
    case 'webhook-queue':
      return <WebhookQueueSandbox />
    case 'east-west-mesh':
      return <EastWestMeshSandbox />
    case 'envelope-kms':
      return <EnvelopeKmsSandbox />
    case 'race-condition':
      return <RaceConditionSandbox />
    case 'audit-redaction':
      return <AuditRedactionSandbox />
    case 'rag-agent-gate':
      return <RagAgentGateSandbox />
    case 'pentest-phase-picker':
      return <PentestPhasePickerSandbox />
    case 'transport-scan':
      return <TransportScanSandbox />
    case 'vhost-enum':
      return <VhostEnumSandbox />
    case 'web-foothold':
      return <WebFootholdSandbox />
    case 'cred-hygiene':
      return <CredHygieneSandbox />
    case 'host-privesc':
      return <HostPrivescSandbox />
    case 'ad-attack-path':
      return <AdAttackPathSandbox />
    case 'pivot-distributed':
      return <PivotDistributedSandbox />
    case 'cloud-container':
      return <CloudContainerSandbox />
    case 'ai-mcp-audit':
      return <AiMcpAuditSandbox />
    case 'ai-opsec':
      return <AiOpsecSandbox />
    case 'report-grader':
      return <ReportGraderSandbox />
    case 'bof-bug-picker':
      return <BofBugPickerSandbox />
    case 'bof-stack-layout':
      return <BofStackLayoutSandbox />
    case 'bof-overflow-stepper':
      return <BofOverflowStepperSandbox />
    case 'bof-mitigations':
      return <BofMitigationsSandbox />
    case 'bof-rop-cfi':
      return <BofRopCfiSandbox />
    case 'bof-heap-int':
      return <BofHeapIntSandbox />
    case 'bof-modern-defense':
      return <BofModernDefenseSandbox />
    default:
      return null
  }
}
