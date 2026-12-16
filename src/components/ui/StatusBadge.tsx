import { Badge, type BadgeTone } from './Badge';

export type StatusKind =
  | 'ready'
  | 'prepared'
  | 'planned'
  | 'active'
  | 'pending'
  | 'under_review'
  | 'resolved'
  | 'rejected'
  | 'archived';

const statusMap: Record<StatusKind, { label: string; tone: BadgeTone }> = {
  ready: { label: 'Ready', tone: 'success' },
  prepared: { label: 'Prepared', tone: 'info' },
  planned: { label: 'Planned', tone: 'neutral' },
  active: { label: 'Active', tone: 'success' },
  pending: { label: 'Pending', tone: 'warning' },
  under_review: { label: 'Under review', tone: 'info' },
  resolved: { label: 'Resolved', tone: 'success' },
  rejected: { label: 'Rejected', tone: 'danger' },
  archived: { label: 'Archived', tone: 'neutral' },
};

export interface StatusBadgeProps {
  status: StatusKind;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusMap[status];

  return (
    <Badge tone={config.tone} dot className={className}>
      {config.label}
    </Badge>
  );
}
