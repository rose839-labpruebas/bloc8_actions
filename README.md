# Web de prova per a GitHub Actions

Aquest repositori conté una web estàtica senzilla creada per a la pràctica del Bloc 8 del curs de Git.

## Objectiu

L'objectiu és configurar un workflow de GitHub Actions que valide automàticament l'estructura bàsica del projecte cada vegada que es fa un `push` a la branca `main`.

## Fitxers principals

- `index.html`: pàgina principal de la web.
- `style.css`: full d'estils.
- `script.js`: interacció senzilla amb JavaScript.
- `.github/workflows/validacio-web.yml`: workflow de validació.

## Workflow

El workflow s'anomena **Validació web estàtica** i s'executa amb dos esdeveniments:

- `push` a la branca `main`.
- `workflow_dispatch`, per a executar-lo manualment des de GitHub Actions.

La tasca automatitzada comprova que existeixen els fitxers principals, valida que l'HTML conté una estructura bàsica i verifica que enllaça correctament `style.css` i `script.js`. Finalment genera un informe de validació i el puja com a artifact.
