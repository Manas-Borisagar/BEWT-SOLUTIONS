export const ALLOWED_RESOURCES = [
  "users",
  "posts",
  "comments",
  "todos",
  "albums",
  "photos",
  "products",
  "orders",
  "categories",
  "students",
] as const;

export type ResourceName = (typeof ALLOWED_RESOURCES)[number];

export interface MockItem {
  id: string;
  name?: string;
  title?: string;
  [key: string]: unknown;
}

export function isValidResource(name: string): name is ResourceName {
  return (ALLOWED_RESOURCES as readonly string[]).includes(name);
}

// Local sample fallback if MOCKAPI_BASE_URL is not configured yet
function getFallbackList(resource: ResourceName): MockItem[] {
  return [
    { id: "1", title: `${resource} item 1`, info: "Sample record 1" },
    { id: "2", title: `${resource} item 2`, info: "Sample record 2" },
    { id: "3", title: `${resource} item 3`, info: "Sample record 3" },
  ];
}

// getALL from MockAPI (or fallback sample data)
export async function getAllFromApi(resource: ResourceName): Promise<MockItem[]> {
  const baseUrl = process.env.MOCKAPI_BASE_URL?.replace(/\/$/, "");
  if (!baseUrl) {
    return getFallbackList(resource);
  }

  const res = await fetch(`${baseUrl}/${resource}`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${resource}`);
  }
  return (await res.json()) as MockItem[];
}

// getByID from MockAPI (or fallback sample data)
export async function getByIdFromApi(
  resource: ResourceName,
  id: string
): Promise<MockItem | null> {
  if (!/^\d+$/.test(id)) return null;

  const baseUrl = process.env.MOCKAPI_BASE_URL?.replace(/\/$/, "");
  if (!baseUrl) {
    return getFallbackList(resource).find((item) => item.id === id) ?? null;
  }

  const res = await fetch(`${baseUrl}/${resource}/${id}`, { cache: "no-store" });
  if (!res.ok) return null;
  return (await res.json()) as MockItem;
}
