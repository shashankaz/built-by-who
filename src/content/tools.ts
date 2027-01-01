export type OwnTool = {
  name: string;
  summary: string;
  image: string;
  url: string;
  /**
   * Shows "Try it here", which opens the tool in a window on our page. The tool has to allow it:
   * its cookies need `SameSite=None; Secure; Partitioned`, or making something fails inside the window.
   */
  opensHere: boolean;
};

// Tools that are part of the site. More can be added in the admin.
export const ownTools: OwnTool[] = [
  {
    name: "Word Portrait",
    summary:
      "Turn a photo into a portrait made of a name, written in dozens of languages.",
    image: "/tools/word-portrait.webp",
    url: "https://word-portrait.vercel.app/",
    // Tested: the page opens in the window, but "Create portrait" ends with "Your session has ended".
    // Switch this on once Word Portrait sets its session cookie as described above.
    opensHere: false,
  },
  {
    name: "MD Reader",
    summary:
      "Read a folder of markdown notes and PDFs as coloured, easy-to-read pages, with search across every note.",
    image: "/tools/md-reader.webp",
    url: "https://md-reader-topaz.vercel.app/",
    opensHere: false,
  },
];

export const toolsText = {
  title: "Free to use",
  body: "Small things we made and liked enough to share.",
  here: "Try it here",
  full: "Open full site",
  download: "Download",
  close: "Close",
  loading: "Opening",
};
