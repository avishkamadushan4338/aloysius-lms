import type { ReactNode } from 'react';
import { Icon, type IconName } from '../../components/Icon';
import { PageHead } from '../../components/ui';

export interface Cta {
  label: string;
  icon: IconName;
  onClick: () => void;
}

export function StaffPage({ eyebrow, title, cta, children }: { eyebrow: string; title: string; cta?: Cta; children: ReactNode }) {
  return (
    <div className="page">
      <PageHead eyebrow={eyebrow} title={title}>
        {cta && (
          <button className="btn btn-brand" style={{ height: 46, borderRadius: 12 }} onClick={cta.onClick}>
            <Icon name={cta.icon} size={17} />
            {cta.label}
          </button>
        )}
      </PageHead>
      {children}
    </div>
  );
}
