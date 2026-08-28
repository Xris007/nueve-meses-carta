# 9 meses contigo ❤️

Carta digital romántica hecha con **React + Vite + TypeScript**, configurada para **pnpm**.

## Versiones fijadas y compatibles

Este proyecto fija explícitamente las versiones para evitar incompatibilidades entre Vite 7 y `@vitejs/plugin-react` 6.x:

- `vite`: `7.3.6`
- `@vitejs/plugin-react`: `5.2.0`
- `react`: `19.1.1`
- `react-dom`: `19.1.1`
- `typescript`: `5.9.2`
- `pnpm`: `10.15.0`

## Requisitos

- Node.js 20.19+ o 22.12+
- pnpm 10+

Comprueba:

```powershell
node -v
pnpm -v
```

## Instalar

Si vienes de una copia anterior del proyecto, borra primero las dependencias y locks antiguos:

```powershell
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item pnpm-lock.yaml -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue
```

Después:

```powershell
pnpm install
pnpm dev
```

## Compilar

```powershell
pnpm build
```

## Previsualizar el build

```powershell
pnpm preview
```

## Personalizar textos

Todo el contenido romántico está en:

```text
src/data/content.ts
```

## Colores

La paleta burgundy está en:

```text
src/styles.css
```
