# RoboMonitor 

A robotics monitoring dashboard designed to monitor robot status, telemetry, position, and activity through a centralized interface.

## Overview

RoboMonitor is a web-based dashboard for monitoring an autonomous robot. It provides a visual interface to understand the robot's operational condition, sensor readings, movement information, and activity history.

The project is being developed as part of the Robotics & Innovation Lab programming team project.

## Features

### 1. Overview Dashboard
- Battery level, speed, distance, and temperature metrics.
- Robot camera panel.
- Robot location displayed on a navigation grid.

### 2. Robot Status
- Robot connection status.
- Current operating mode.
- Left and right motor status.
- Sensor readings, including distance and temperature.
- Robot information panel.

### 3. Telemetry
- Speed monitoring charts.
- Battery level monitoring charts.
- Visual representation of robot readings over time.

### 4. Activity Logs
- Robot connection events.
- Movement activity.
- Obstacle detection events.
- Battery and sensor updates.

### 5. Settings
- Robot configuration information.
- Notification preference toggle.
- Display preference toggle.
- System information.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type-safe JavaScript |
| Vite | Development and build tooling |
| Tailwind CSS | Styling and layouts |
| React Router | Page navigation |
| Recharts | Telemetry charts |
| Lucide React | Interface icons |

## Project Structure

```text
RoboMonitor/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   └── dashboard/
│   │   ├── pages/
│   │   │   ├── Overview.tsx
│   │   │   ├── RobotStatus.tsx
│   │   │   ├── Telemetry.tsx
│   │   │   ├── ActivityLogs.tsx
│   │   │   └── Settings.tsx
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/YashPalkar297/RoboMonitor.git
```

2. Navigate to the frontend directory:

```bash
cd RoboMonitor/frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

**Note:** Some displayed readings and activity records currently use sample demonstration data. Backend and live telemetry integration are planned development tasks.

## Future Improvements

- Integrate a simulated robot telemetry source.
- Connect the frontend to a backend API.
- Support real-time telemetry updates.
- Integrate a robot camera stream.
- Improve responsive layouts and user experience.

---

**Project:** RoboMonitor  
**Category:** Robotics Monitoring Dashboard  
**Development:** Robotics & Innovation Lab
