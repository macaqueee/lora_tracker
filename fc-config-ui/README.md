# FC Config UI (Betaflight / iNav)

A minimal React + TypeScript frontend for reading basic flight controller info, editing PID values, viewing receiver channels, and listing modes. Works against a REST backend that you provide.

## Tech
- React + TypeScript
- Vite
- react-router-dom

## Development

```bash
npm i
npm run dev
```

Set `VITE_API_BASE_URL` if your backend is on a different origin:

```bash
cp .env.example .env
# Edit .env as needed
```

## Build

```bash
npm run build
```

## Pages
- Dashboard: firmware, status, battery, craft info
- PID Tuning: simple P/I/D editor for roll/pitch/yaw with save
- Receiver: polling channel values and rendering bars
- Modes: read-only table of configured modes

## API Contract (suggested)

Adjust to your backend as needed. All responses are JSON.

- GET `/api/info`
  - 200 OK
  ```json
  {
    "firmware": "betaflight",
    "version": "4.5.0",
    "target": "STM32F405",
    "mcu": "F405",
    "craftName": "MyQuad",
    "buildDate": "2024-12-01T12:34:56Z",
    "uptimeSec": 12345,
    "arming": { "armed": false, "reason": "THROTTLE" },
    "mode": { "name": "ANGLE" },
    "battery": { "voltage": 15.8, "cellCount": 4 }
  }
  ```

- GET `/api/pid`
  - 200 OK
  ```json
  {
    "profileId": 0,
    "pid": {
      "roll": { "p": 45, "i": 50, "d": 30 },
      "pitch": { "p": 50, "i": 55, "d": 35 },
      "yaw": { "p": 60, "i": 60, "d": 0 }
    }
  }
  ```
- PUT `/api/pid`
  - body: same shape as GET response
  - 200 OK -> updated profile

- GET `/api/receiver`
  - 200 OK
  ```json
  {
    "channels": [
      { "name": "ROLL", "us": 1500 },
      { "name": "PITCH", "us": 1500 },
      { "name": "YAW", "us": 1500 },
      { "name": "THROTTLE", "us": 1000 },
      { "name": "AUX1", "us": 1000 },
      { "name": "AUX2", "us": 2000 }
    ]
  }
  ```

- GET `/api/modes`
  - 200 OK
  ```json
  [
    { "name": "ARM", "auxChannel": "AUX1", "range": [1300, 1700], "active": false },
    { "name": "ANGLE", "auxChannel": "AUX2", "range": [1700, 2000], "active": true }
  ]
  ```

## Notes
- Set `VITE_API_BASE_URL` for cross-origin setups (e.g., `http://192.168.4.1:8080`).
- The UI uses minimal inline styles; swap in your preferred UI kit as needed.
