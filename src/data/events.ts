export type Event = {
  id: number;
  slug: string;
  name: string;
  video?: string;
  frame: string;
  raw?: string;
};

export const events: Event[] = [
  {
    id: 1,
    slug: "Adhi & Rima",
    name: "Wedding Adhi & Rima",
    frame:
      "https://drive.google.com/drive/folders/1L3gu83DUFidMSDy4jKLJDE2gwsUBcpQQ",
    video:
      "https://drive.google.com/drive/folders/1YktoXm-oFCiVvRrW2_-0hrQ-1ztIaMBE",
    raw: "https://drive.google.com/drive/folders/1NofGTX034unbpCgHBhw4rMBN7IoPtoZY",
  },
];
