import {agent,tool} from '@future-agi/omega-sdk';
import {dedupe,isFree,verify} from './lib.js';

export const scoutTool = tool({
  name: 'scout_scan',
  description: 'Filter free deduped items',
  inputSchema: {
    type: 'object',
    properties: {
      items: {type: 'array'}
    },
    required: ['items']
  },
  execute: ({items}) => dedupe(items).filter(isFree)
});

export const verifierTool = tool({
  name: 'verifier_check',
  description: 'Verify items',
  inputSchema: {
    type: 'object',
    properties: {
      items: {type: 'array'}
    },
    required: ['items']
  },
  execute: ({items}) => items.map(i => verify(i))
});

export const scout = agent({
  id: 'scout',
  name: 'Scout',
  instructions: 'Scan public sources for explicitly free bounties; reject paid/student/card items.',
  model: process.env.OMEGA_MODEL || 'echo',
  tools: [scoutTool]
});

export const verifier = agent({
  id: 'verifier',
  name: 'Verifier',
  instructions: 'Verify items',
  model: process.env.OMEGA_MODEL || 'echo',
  tools: [verifierTool]
});
