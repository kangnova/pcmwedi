export type AlbumPhoto = {
  src: string;
  alt: string;
  type: "photo" | "video";
};

export type Album = {
  slug: string;
  title: string;
  tag: string;
  photos: AlbumPhoto[];
};
