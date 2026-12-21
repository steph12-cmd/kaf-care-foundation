// Talks to Firebase (Firestore database + login) using plain web requests.
// No Firebase code library is needed, so it stays small and easy to follow.
// Used by the public pages (reading) and by the /admin page (reading + writing).

const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const PROJECT_ID = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

// True when the Firebase details have been added to the env file.
export const firebaseReady = Boolean(API_KEY && PROJECT_ID);

const DB = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

// A saved item: an id plus text fields. Lists of text (like photos) are string[].
export type Item = { id: string } & Record<string, string | string[]>;

// ---------- Login ----------

// Signs in with email + password. Returns a token that proves who we are.
export async function signIn(email: string, password: string): Promise<string> {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    }
  );
  const data = await res.json();
  if (!res.ok) throw new Error("Wrong email or password.");
  return data.idToken as string;
}

// ---------- Converting between our items and Firestore's format ----------

// Our item -> Firestore format
function toFields(values: Record<string, string | string[]>) {
  const fields: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(values)) {
    fields[key] = Array.isArray(value)
      ? { arrayValue: { values: value.map((v) => ({ stringValue: v })) } }
      : { stringValue: value };
  }
  return fields;
}

// Firestore format -> our item
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function fromDoc(doc: any): Item {
  const item: Item = { id: String(doc.name).split("/").pop() as string };
  for (const [key, v] of Object.entries(doc.fields ?? {}) as [string, any][]) {
    if (v.arrayValue) item[key] = (v.arrayValue.values ?? []).map((x: any) => x.stringValue);
    else item[key] = v.stringValue ?? "";
  }
  return item;
}

// ---------- Reading ----------

// Gets everything in a collection ("posts" or "gallery").
// Returns an empty list if Firebase is not set up yet or something goes wrong,
// so the public site never breaks.
export async function listItems(collection: string, init?: RequestInit): Promise<Item[]> {
  if (!firebaseReady) return [];
  try {
    const res = await fetch(`${DB}/${collection}?pageSize=300`, init);
    if (!res.ok) return [];
    const data = await res.json();
    return (data.documents ?? []).map(fromDoc);
  } catch {
    return [];
  }
}

// ---------- Writing (needs the login token) ----------

function authHeaders(token: string) {
  return { "Content-Type": "application/json", Authorization: `Bearer ${token}` };
}

async function check(res: Response) {
  if (res.status === 401 || res.status === 403) {
    throw new Error("Your login has expired or is not allowed. Please sign in again.");
  }
  if (!res.ok) throw new Error("Something went wrong. Please try again.");
}

// Adds a new item.
export async function addItem(collection: string, token: string, values: Record<string, string | string[]>) {
  const res = await fetch(`${DB}/${collection}`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ fields: toFields(values) }),
  });
  await check(res);
}

// Changes an existing item.
export async function updateItem(
  collection: string,
  id: string,
  token: string,
  values: Record<string, string | string[]>
) {
  const mask = Object.keys(values)
    .map((k) => `updateMask.fieldPaths=${encodeURIComponent(k)}`)
    .join("&");
  const res = await fetch(`${DB}/${collection}/${id}?${mask}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify({ fields: toFields(values) }),
  });
  await check(res);
}

// Deletes an item.
export async function deleteItem(collection: string, id: string, token: string) {
  const res = await fetch(`${DB}/${collection}/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  await check(res);
}
