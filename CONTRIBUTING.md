# Contribuir

## Pull requests

1. Crea una rama para tus cambios; no trabajes directamente sobre `main`.
2. Abre un pull request dirigido a `main` y completa la plantilla.
3. Espera la aprobación de al menos una de las personas listadas en
   [`.github/CODEOWNERS`](.github/CODEOWNERS) antes de integrar el PR.

Las personas indicadas en `CODEOWNERS` deben tener acceso de escritura al
repositorio para que GitHub pueda solicitar sus revisiones y reconocer sus
aprobaciones como revisiones de responsables del código.

## Protección de `main`

El repositorio tiene activo el ruleset **Protect main: PR and code owner
review**, que aplica a `main` y requiere:

- integrar los cambios mediante un pull request;
- al menos una aprobación;
- aprobación de un responsable del código.

Una vez que [`.github/CODEOWNERS`](.github/CODEOWNERS) esté en `main`, la
aprobación de cualquiera de las tres personas listadas satisface la revisión de
responsable del código. Cada una debe tener acceso de escritura al repositorio
para que GitHub pueda solicitar y reconocer sus revisiones.
