export type Stage3DAction = 'idle' | 'correct' | 'wrong' | 'victory' | 'defeat';

export interface Stage3DProps {
  stageNum: 1 | 2 | 3 | 4;
  progress: number;
  currentStep: number;
  totalSteps: number;
  combo: number;
  hearts?: number;
  maxHearts?: number;
  bossHpPct?: number;
  bossName?: string;
  lastEvent: Stage3DAction;
  eventSeq: number;
  lastDeltaText?: string;
  tier?: 1 | 2 | 3;
  shieldActive?: boolean;
  freezeActive?: boolean;
  doubleActive?: boolean;
  heroClass?: 'knight' | 'mage' | 'ranger';
}

export interface SceneRenderState {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  time: number;
  dt: number;
  props: Stage3DProps;
  actionAge: number;
  actionType: Stage3DAction;
  shakeX: number;
  shakeY: number;
  cameraZoom?: number;
  parallaxX?: number;
  parallaxY?: number;
}
