# Bundle status guide: ecosystem portal bundle

## Vocabulary

| Term | Meaning here |
|------|----------------|
| **ASSEMBLED** | Content converged; seal may be updated after edits |
| **VERIFY** | `sign_bundle.py verify` returns OK |
| **H-MEDIA-*** | Mediabunny partnership hypotheses (this bundle) |
| **H-NOV-SEAL** | Novella edit lockbox (Novella collaboration bundle, still primary product proof) |

## Layers

1. **Human corpus**: strategy, legal, developer, partner markdown  
2. **Pathways YAML**: `mediabunny-pathways/pathways/*.yaml`  
3. **Bundle seal**: `attestations/` content manifest + signature  
4. **Aqua sidecars**: `.aqua.json` on pathway YAML (when generated)  
5. **Portal site**: `portal/` Astro build mirroring corpus  

## Reciprocation

- **Required on Novella collaboration bundle:** Gasper H-NOV-SEAL lockbox  
- **Optional on ecosystem portal bundle:** Mediabunny stub bundle (H-MEDIA-RECIPROCATE)
