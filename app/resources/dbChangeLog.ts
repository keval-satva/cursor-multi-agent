export interface DbChangeLogEntry {
  readonly id: string;
  readonly appliedAt: Date;
  readonly description: string;
}

