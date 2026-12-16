<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-airplane — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-airplane-v1`
- **Display Name**: Open Airplane Flight Operations
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openAirplaneOpsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openAirplaneOpsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Aircraft` (PK: `entityId`) — An individual aircraft registered in the fleet, tracking airworthiness status and operational readiness.
- `Airport` (PK: `entityId`) — An airport facility with runway, terminal, and operational capability metadata.
- `Flight` (PK: `entityId`) — A scheduled or in-progress flight operation connecting origin and destination airports.
- `FlightCrew` (PK: `entityId`) — A crew member assigned to a flight operation with role and qualification tracking.
- `MaintenanceRecord` (PK: `entityId`) — A maintenance event logged against an aircraft, tracking work type, cost, and completion.
- `SafetyIncident` (PK: `entityId`) — A reported safety event with severity classification and resolution tracking.
