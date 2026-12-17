// Site content lives in content/site.json, which the Decap CMS editor
// (at /admin/index.html) edits. This file just re-exports it so the
// components can keep importing `site` from here.
import data from "./site.json";

export const site = data;
