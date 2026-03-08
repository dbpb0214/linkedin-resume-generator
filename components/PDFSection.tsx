"use client";

import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import { ResumePDF } from "./ResumePDF";
import type { Profile } from "@/types/profile";

interface Props {
  profile: Profile;
  downloadClass: string;
  viewerClass: string;
}

export function PDFSection({ profile, downloadClass, viewerClass }: Props) {
  return (
    <>
      <PDFDownloadLink
        document={<ResumePDF profile={profile} />}
        fileName={`${profile.fullName.replace(/\s+/g, "_")}_resume.pdf`}
        className={downloadClass}
      >
        {({ loading }) => (loading ? "Preparing PDF…" : "Download PDF")}
      </PDFDownloadLink>
      <div className={viewerClass}>
        <PDFViewer width="100%" height="100%" showToolbar={false}>
          <ResumePDF profile={profile} />
        </PDFViewer>
      </div>
    </>
  );
}
