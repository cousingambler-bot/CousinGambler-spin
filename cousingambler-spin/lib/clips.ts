export type Clip = { id: string; title: string; thumb: string; views: number; url: string };

const CHANNEL = "cousingambler";

// Fallback list if Kick can't be reached. Add clips by hand: { id, title, thumb, views, url }
export const MANUAL: Clip[] = [];

type Raw = Record<string, unknown>;
const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : 0);

export async function getClips(): Promise<{ clips: Clip[]; live: boolean }> {
  try {
    const res = await fetch(`https://kick.com/api/v2/channels/${CHANNEL}/clips`, {
      headers: { accept: "application/json", "user-agent": "Mozilla/5.0 (compatible; CousinGambler/1.0)" },
      next: { revalidate: 600 },
    });
    if (!res.ok) throw new Error(String(res.status));
    const json = (await res.json()) as Raw;
    const list = (Array.isArray(json.clips) ? json.clips : Array.isArray(json.data) ? json.data : []) as Raw[];
    const clips = list.slice(0, 24).map((c) => {
      const id = str(c.id);
      return {
        id,
        title: str(c.title) || "Clip",
        thumb: str(c.thumbnail_url) || str(c.thumbnail),
        views: num(c.view_count) || num(c.views),
        url: `https://kick.com/${CHANNEL}/clips/${id}`,
      };
    }).filter((c) => c.id);
    if (clips.length) return { clips, live: true };
  } catch {
    /* fall through to manual list */
  }
  return { clips: MANUAL, live: false };
}
