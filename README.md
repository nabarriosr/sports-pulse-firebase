# Sports Pulse (Firebase / GCP)

Backend ligero para métricas de rendimiento deportivo en vivo. Salió de un MVP para startup deportiva: entrenadores querían ver tiempos de vuelta en móvil sin montar infra propia.

## Qué hace

- API Express que escribe/lee métricas en Firestore (emulador local o proyecto GCP)
- Modelo: `athletes`, `sessions`, `laps`
- Reglas de seguridad de ejemplo en `firestore.rules`

## Stack

Node.js · Firebase Admin · GCP · Firestore

## Setup

```bash
npm install
firebase emulators:start --only firestore   # terminal 1
npm run dev                                  # terminal 2
```

Sin emulador, exporta `GOOGLE_APPLICATION_CREDENTIALS` apuntando a service account.

## Industria

Deportes / entretenimiento / fan engagement. USP: schema simple que escala a torneos multi-sede sin reescribir el modelo.

---

Nestor Barrios
