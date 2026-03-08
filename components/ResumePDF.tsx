import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import type { Profile } from "@/types/profile";

Font.register({
  family: "Helvetica",
  fonts: [],
});

const colors = {
  primary: "#1a1a2e",
  accent: "#2563eb",
  muted: "#6b7280",
  border: "#e5e7eb",
  background: "#f9fafb",
};

const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    fontSize: 10,
    color: colors.primary,
    paddingTop: 80,
    paddingBottom: 60,
    paddingHorizontal: 48,
  },
  // Fixed header — repeats on every page
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.primary,
    color: "#ffffff",
    paddingHorizontal: 48,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerName: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#ffffff",
  },
  headerHeadline: {
    fontSize: 9,
    color: "#cbd5e1",
    marginTop: 2,
  },
  // Fixed footer — repeats on every page
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: 48,
    paddingVertical: 10,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  footerText: {
    fontSize: 8,
    color: colors.muted,
  },
  // Profile section
  profileSection: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profilePic: {
    width: 72,
    height: 72,
    borderRadius: 36,
    marginRight: 16,
    objectFit: "cover",
  },
  profilePicPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.border,
    marginRight: 16,
  },
  profileName: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
  },
  profileHeadline: {
    fontSize: 11,
    color: colors.muted,
  },
  // Section headings
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: colors.accent,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 10,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.accent,
  },
  section: {
    marginBottom: 18,
  },
  // Experience / Education item
  item: {
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2,
  },
  itemTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
  },
  itemDate: {
    fontSize: 9,
    color: colors.muted,
  },
  itemSubtitle: {
    fontSize: 9,
    color: colors.muted,
    marginBottom: 3,
  },
  itemDescription: {
    fontSize: 9,
    lineHeight: 1.5,
    color: "#374151",
  },
});

interface ResumePDFProps {
  profile: Profile;
}

export function ResumePDF({ profile }: ResumePDFProps) {
  return (
    <Document
      title={`${profile.fullName} – Resume`}
      author={profile.fullName}
    >
      <Page size="A4" style={styles.page}>
        {/* Fixed header */}
        <View style={styles.header} fixed>
          <View>
            <Text style={styles.headerName}>{profile.fullName}</Text>
            <Text style={styles.headerHeadline}>{profile.headline}</Text>
          </View>
        </View>

        {/* Fixed footer with page numbers */}
        <View style={styles.footer} fixed>
          <Text
            style={styles.footerText}
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>

        {/* Profile section */}
        <View style={styles.profileSection}>
          {profile.profilePicBase64 ? (
            <Image style={styles.profilePic} src={profile.profilePicBase64} />
          ) : (
            <View style={styles.profilePicPlaceholder} />
          )}
          <View>
            <Text style={styles.profileName}>{profile.fullName}</Text>
            <Text style={styles.profileHeadline}>{profile.headline}</Text>
          </View>
        </View>

        {/* Work Experience */}
        {profile.experiences.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Work Experience</Text>
            {profile.experiences.map((exp, i) => (
              <View key={i} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{exp.title}</Text>
                  <Text style={styles.itemDate}>{exp.dateRange}</Text>
                </View>
                <Text style={styles.itemSubtitle}>{exp.company}</Text>
                {exp.description ? (
                  <Text style={styles.itemDescription}>{exp.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {profile.education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {profile.education.map((edu, i) => (
              <View key={i} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{edu.school}</Text>
                  <Text style={styles.itemDate}>{edu.dateRange}</Text>
                </View>
                <Text style={styles.itemSubtitle}>
                  {[edu.degree, edu.fieldOfStudy].filter(Boolean).join(", ")}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
