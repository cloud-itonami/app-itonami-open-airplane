export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-airplane" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-airplane-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openairplaneaviationops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenAirplane" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Airplane Aviation Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for airport, aircraft, flight, and safety incident operations managed through the open-airplane appview edge worker." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/open-airplane-aviation-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Airport": "entityId",
  "Aircraft": "entityId",
  "Flight": "entityId",
  "SafetyIncident": "entityId",
  "FlightCrew": "entityId",
  "MaintenanceRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-flight": {
    "objectType": "Flight",
    "primaryKey": "entityId"
  },
  "report-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "resolve-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "log-maintenance": {
    "objectType": "MaintenanceRecord",
    "primaryKey": "entityId"
  },
  "assign-crew": {
    "objectType": "FlightCrew",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
