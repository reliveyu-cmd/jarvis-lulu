// SPDX-License-Identifier: MIT
const lulu = {
  "name": "Jarvis 噜噜",
  "image": "spritesheet.png",
  "spriteVersionNumber": 2,
  "columns": 8,
  "rows": 11,
  "frameWidth": 192,
  "frameHeight": 208,
  "neutral": {
    "row": 0,
    "column": 6
  },
  "animations": [
    {
      "id": "idle",
      "label": "待机",
      "row": 0,
      "durationsMs": [280, 110, 110, 140, 140, 320]
    },
    {
      "id": "running-right",
      "label": "向右跑",
      "row": 1,
      "durationsMs": [120, 120, 120, 120, 120, 120, 120, 220]
    },
    {
      "id": "running-left",
      "label": "向左跑",
      "row": 2,
      "durationsMs": [120, 120, 120, 120, 120, 120, 120, 220]
    },
    {
      "id": "waving",
      "label": "挥手",
      "row": 3,
      "durationsMs": [140, 140, 140, 280]
    },
    {
      "id": "jumping",
      "label": "跳跃",
      "row": 4,
      "durationsMs": [140, 140, 140, 140, 280]
    },
    {
      "id": "failed",
      "label": "沮丧",
      "row": 5,
      "durationsMs": [140, 140, 140, 140, 140, 140, 140, 240]
    },
    {
      "id": "waiting",
      "label": "等待",
      "row": 6,
      "durationsMs": [150, 150, 150, 150, 150, 260]
    },
    {
      "id": "running",
      "label": "记笔记",
      "row": 7,
      "durationsMs": [120, 120, 120, 120, 120, 220]
    },
    {
      "id": "review",
      "label": "检查",
      "row": 8,
      "durationsMs": [150, 150, 150, 150, 150, 280]
    }
  ],
  "look": {
    "rows": [9, 10],
    "directions": 16,
    "stepDegrees": 22.5,
    "origin": "up",
    "clockwise": true
  }
};
