import React from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, ToranGarland } from './Ornaments';

export const InvitationScrollSection: React.FC = () => {
  return (
    <section id="invitation" className="scroll-section">
      <ToranGarland position="top" />
      <SideFloralVines />

      <div className="scroll-container">
        <div className="scroll-roller" aria-hidden="true" />
        <span className="scroll-tassel scroll-tassel-tl" aria-hidden="true" />
        <span className="scroll-tassel scroll-tassel-tr" aria-hidden="true" />

        <div className="scroll-parchment">
          <p className="scroll-eyebrow">{weddingData.invitation.eyebrow}</p>
          <p className="scroll-lead">{weddingData.invitation.lead}</p>
          <LotusDivider variant="rose" />

          <p className="scroll-body">{weddingData.invitation.message}</p>

          <div className="scroll-rule" aria-hidden="true" />

          <div className="scroll-hosts">
            {weddingData.invitation.hosts.map((host) => (
              <div key={host}>{host}</div>
            ))}
          </div>

          <p className="scroll-signature">{weddingData.invitation.signature}</p>
        </div>

        <span className="scroll-tassel scroll-tassel-bl" aria-hidden="true" />
        <span className="scroll-tassel scroll-tassel-br" aria-hidden="true" />
        <div className="scroll-roller" aria-hidden="true" />
      </div>
    </section>
  );
};
