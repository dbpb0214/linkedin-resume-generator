import { NextResponse } from "next/server";
import type { Profile, Experience, Education } from "@/types/profile";

interface PDLExperience {
  title?: { name?: string };
  company?: { name?: string };
  start_date?: string | null;
  end_date?: string | null;
  summary?: string;
}

interface PDLEducation {
  school?: { name?: string };
  degrees?: string[];
  majors?: string[];
  start_date?: string | null;
  end_date?: string | null;
}

interface PDLProfile {
  full_name?: string;
  job_title?: string;
  experience?: PDLExperience[];
  education?: PDLEducation[];
}

function formatDateStr(s?: string | null): string {
  if (!s) return "";
  const [year, month] = s.split("-");
  if (month) {
    const d = new Date(Number(year), Number(month) - 1);
    return d.toLocaleString("en-US", { month: "short", year: "numeric" });
  }
  return year;
}

function formatDateRangeStr(start?: string | null, end?: string | null): string {
  const s = formatDateStr(start);
  const e = end ? formatDateStr(end) : "Present";
  if (!s) return e === "Present" ? "" : e;
  return `${s} – ${e}`;
}

async function toBase64DataUri(url: string): Promise<string> {
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        Referer: "https://www.linkedin.com/",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
    });
    if (!res.ok) return "";
    const buf = await res.arrayBuffer();
    const contentType = res.headers.get("content-type") ?? "image/jpeg";
    return `data:${contentType};base64,${Buffer.from(buf).toString("base64")}`;
  } catch {
    return "";
  }
}

async function fetchLinkedInProfilePic(linkedinUrl: string): Promise<string> {
  try {
    const res = await fetch(linkedinUrl, {
      headers: {
        "User-Agent":
          "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
        Accept: "text/html,application/xhtml+xml",
      },
    });
    if (!res.ok) return "";
    const html = await res.text();
    const metaMatch = html.match(/<meta[^>]+property="og:image"[^>]*>/i);
    if (!metaMatch) return "";
    const contentMatch = metaMatch[0].match(/content="([^"]+)"/);
    if (!contentMatch) return "";
    const imgUrl = contentMatch[1].replace(/&amp;/g, "&");
    return await toBase64DataUri(imgUrl);
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  try {
    const { linkedinUrl } = await request.json();
    if (!linkedinUrl || typeof linkedinUrl !== "string") {
      return NextResponse.json(
        { error: "linkedinUrl is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.PDL_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "PDL_API_KEY is not configured" },
        { status: 500 }
      );
    }

    const pdlUrl = `https://api.peopledatalabs.com/v5/person/enrich?profile=${encodeURIComponent(linkedinUrl)}`;

    const [pdlRes, profilePicBase64] = await Promise.all([
      fetch(pdlUrl, { headers: { "X-Api-Key": apiKey } }),
      fetchLinkedInProfilePic(linkedinUrl),
    ]);

    if (!pdlRes.ok) {
      const errorText = await pdlRes.text();
      return NextResponse.json(
        { error: `PDL error: ${pdlRes.status} ${errorText}` },
        { status: pdlRes.status }
      );
    }

    const pdlJson = await pdlRes.json();
    const data: PDLProfile = pdlJson.data ?? {};

    const experiences: Experience[] = (data.experience ?? []).map((exp) => ({
      company: exp.company?.name ?? "",
      title: exp.title?.name ?? "",
      dateRange: formatDateRangeStr(exp.start_date, exp.end_date),
      description: exp.summary ?? "",
    }));

    const education: Education[] = (data.education ?? []).map((edu) => ({
      school: edu.school?.name ?? "",
      degree: edu.degrees?.[0] ?? "",
      fieldOfStudy: edu.majors?.[0] ?? "",
      dateRange: formatDateRangeStr(edu.start_date, edu.end_date),
    }));

    const profile: Profile = {
      fullName: data.full_name ?? "",
      headline: data.job_title ?? "",
      profilePicBase64,
      experiences,
      education,
    };

    return NextResponse.json(profile);
  } catch (err) {
    console.error("Error in /api/profile:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
