<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-pharma — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-pharma-v1`
- **Display Name**: Pharma Kanri Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `pharmaKampoKanriToRepositoryAnchor` -> `gov.RepositoryAnchor`, `pharmaKampoKanriToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KampoSeihin` (PK: `entityId`) — A registered traditional Japanese medicine (Kampo) product with regulatory classification and formulation details.
- `ByouinShouhin` (PK: `entityId`) — A pharmaceutical supply item tracked within a hospital or clinic pharmacy inventory system.
- `KoukiKiroku` (PK: `entityId`) — A regulatory approval or renewal record filed with PMDA for a Kampo product.
- `KuzuriChain` (PK: `entityId`) — A supply-chain distribution chain tracking movement of Kampo products from manufacturer to dispensing point.
- `RinshouKyouju` (PK: `entityId`) — A clinical study or trial record associated with Kampo product efficacy and safety evaluation.
- `ShouhaiToroku` (PK: `entityId`) — A regulatory recall registration record for a Kampo product requiring market withdrawal or corrective action.
