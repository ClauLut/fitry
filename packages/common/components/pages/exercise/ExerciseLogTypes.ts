export type LastLog = {
    date: string,
  } & Log;
  
export type Log = {
    id: number; 
    amount?: number,
    reps?: number,
    isSkipped?: boolean
}