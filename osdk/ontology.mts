import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-open-airplane under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAirport = defineObject({
  apiName: "Airport",
  displayName: "Airport",
  pluralDisplayName: "Airports",
  description: "A physical airport facility with operational metadata used in flight scheduling and incident reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    icaoCode: str(),
    name: str(),
    runwayCount: int(),
    elevationMeters: dbl(),
    operationalStatus: str(),
    lastInspectionDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAircraft = defineObject({
  apiName: "Aircraft",
  displayName: "Aircraft",
  pluralDisplayName: "Aircrafts",
  description: "An individual aircraft registered in the fleet with maintenance and operational tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registration: str(),
    model: str(),
    manufacturer: str(),
    totalFlightHours: dbl(),
    isAirworthy: bool(),
    lastMaintenanceDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlight = defineObject({
  apiName: "Flight",
  displayName: "Flight",
  pluralDisplayName: "Flights",
  description: "A scheduled or executed flight operation connecting an aircraft between airports.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flightNumber: str(),
    departureTime: ts(),
    arrivalTime: ts(),
    status: str(),
    passengerCount: int(),
    fuelLoadKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety event associated with a flight or airport operation requiring investigation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    severity: str(),
    reportedAt: ts(),
    description: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFlightCrew = defineObject({
  apiName: "FlightCrew",
  displayName: "Flight Crew",
  pluralDisplayName: "Flight Crews",
  description: "A crew assignment linking personnel to a specific flight operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewRole: str(),
    licenseNumber: str(),
    hoursFlownThisMonth: dbl(),
    restPeriodCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceRecord = defineObject({
  apiName: "MaintenanceRecord",
  displayName: "Maintenance Record",
  pluralDisplayName: "Maintenance Records",
  description: "A maintenance event logged against an aircraft for tracking airworthiness compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workOrderNumber: str(),
    maintenanceType: str(),
    costUsd: dbl(),
    completedAt: ts(),
    technicianId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFlightDepartureAirport = defineLink({
  apiName: "flightDepartureAirport",
  one: {
    object: objFlight,
    metadata: {
      apiName: "departingFlights",
      displayName: "departingFlights",
      pluralDisplayName: "departingFlights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirport,
    metadata: {
      apiName: "departureAirport",
      displayName: "departureAirport",
      pluralDisplayName: "departureAirport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightArrivalAirport = defineLink({
  apiName: "flightArrivalAirport",
  one: {
    object: objFlight,
    metadata: {
      apiName: "arrivingFlights",
      displayName: "arrivingFlights",
      pluralDisplayName: "arrivingFlights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAirport,
    metadata: {
      apiName: "arrivalAirport",
      displayName: "arrivalAirport",
      pluralDisplayName: "arrivalAirport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlightAssignedAircraft = defineLink({
  apiName: "flightAssignedAircraft",
  one: {
    object: objFlight,
    metadata: {
      apiName: "assignedFlights",
      displayName: "assignedFlights",
      pluralDisplayName: "assignedFlights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAircraft,
    metadata: {
      apiName: "operatedAircraft",
      displayName: "operatedAircraft",
      pluralDisplayName: "operatedAircraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentRelatedFlight = defineLink({
  apiName: "incidentRelatedFlight",
  one: {
    object: objSafetyIncident,
    metadata: {
      apiName: "relatedIncidents",
      displayName: "relatedIncidents",
      pluralDisplayName: "relatedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlight,
    metadata: {
      apiName: "incidentFlight",
      displayName: "incidentFlight",
      pluralDisplayName: "incidentFlight",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrewAssignedFlight = defineLink({
  apiName: "crewAssignedFlight",
  one: {
    object: objFlightCrew,
    metadata: {
      apiName: "assignedFlights",
      displayName: "assignedFlights",
      pluralDisplayName: "assignedFlights",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFlight,
    metadata: {
      apiName: "crewAssignment",
      displayName: "crewAssignment",
      pluralDisplayName: "crewAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScheduleFlight = defineCreateObjectAction({
  objectType: objFlight,
  apiName: "schedule-flight",
  displayName: "Schedule Flight",
  description: "Creates or updates a flight operation with departure and arrival airport assignments, matching the BPMN schedule-flight process.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flightNumber: reqStr(),
    departureTime: reqTs(),
    arrivalTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "report-incident",
  displayName: "Report Incident",
  description: "Files a new safety incident report linked to a flight, applying the DMN incident-severity decision table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "resolve-incident",
  displayName: "Resolve Incident",
  description: "Marks a safety incident as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    severity: reqStr(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceRecord,
  apiName: "log-maintenance",
  displayName: "Log Maintenance",
  description: "Records a maintenance event against an aircraft and updates the aircraft airworthiness status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workOrderNumber: reqStr(),
    maintenanceType: reqStr(),
    costUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrew = defineCreateObjectAction({
  objectType: objFlightCrew,
  apiName: "assign-crew",
  displayName: "Assign Crew",
  description: "Assigns a crew member to a flight operation with role and compliance validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewRole: reqStr(),
    licenseNumber: reqStr(),
    hoursFlownThisMonth: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
