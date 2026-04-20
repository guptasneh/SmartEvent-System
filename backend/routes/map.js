const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

// Adjacency list for venue
const graph = {
  Entrance: { Reception: 5 },
  Reception: { Entrance: 5, ZoneA: 10, ZoneB: 15, HelpDesk: 10 },
  ZoneA: { Reception: 10, Washroom1: 5, ZoneB: 10, Canteen: 20 },
  ZoneB: { Reception: 15, ZoneA: 10, ZoneC: 10, MentorZone: 20 },
  ZoneC: { ZoneB: 10, RestZone: 15, Washroom2: 5 },
  Canteen: { ZoneA: 20, RestZone: 5, Water1: 2 },
  Washroom1: { ZoneA: 5 },
  Washroom2: { ZoneC: 5 },
  Water1: { Canteen: 2 },
  Water2: { MentorZone: 5 },
  MentorZone: { ZoneB: 20, Water2: 5, HelpDesk: 15 },
  HelpDesk: { Reception: 10, MentorZone: 15, Staircase: 10 },
  Waiting1: { Entrance: 5 },
  Waiting2: { Entrance: 5 },
  RestZone: { Canteen: 5, ZoneC: 15 },
  Staircase: { HelpDesk: 10 }
};

const getShortestPath = (start, end, graphNodes, crowdWeights, avoidCrowd) => {
  const distances = {};
  const prev = {};
  const pq = new Set(Object.keys(graphNodes));

  for (let node of pq) {
    distances[node] = Infinity;
  }
  distances[start] = 0;

  while (pq.size > 0) {
    let minNode = null;
    for (let node of pq) {
      if (minNode === null || distances[node] < distances[minNode]) {
        minNode = node;
      }
    }

    if (distances[minNode] === Infinity) break;
    
    pq.delete(minNode);

    if (minNode === end) break;

    for (let neighbor in graphNodes[minNode]) {
      let weight = graphNodes[minNode][neighbor];
      if (avoidCrowd && crowdWeights && crowdWeights[neighbor]) {
         weight += (crowdWeights[neighbor] * 2); // Penalty
      }
      let alt = distances[minNode] + weight;
      if (alt < distances[neighbor]) {
        distances[neighbor] = alt;
        prev[neighbor] = minNode;
      }
    }
  }

  const path = [];
  let u = end;
  if (prev[u] !== undefined || u === start) {
      while(u !== undefined) {
          path.unshift(u);
          u = prev[u];
      }
  }
  return path;
};

// We will simulate reading ongoing crowd from our global variable (or cache).
// Since it's global inside socket/index, we can export logic there, or just mock it here.
let currentCrowd = {}; 
const setCrowd = (c) => currentCrowd = c;

router.get('/nodes', (req, res) => {
  res.json(Object.keys(graph));
});

router.get('/route', auth, (req, res) => {
  const { from, to, avoidCrowd } = req.query;
  const path = getShortestPath(from, to, graph, currentCrowd, avoidCrowd === 'true');
  res.json({ path });
});

module.exports = { router, setCrowd };
