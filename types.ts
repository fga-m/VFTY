
export interface Verse {
  id: number;
  reference: string;
  text: string;
}

export type AppState = 'welcome' | 'shuffling' | 'display';
