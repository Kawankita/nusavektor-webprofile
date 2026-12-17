import metadata from "./image-meta.json";

export type ImageKey = keyof typeof metadata;

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
};

export function image(key: ImageKey): ImageAsset {
  return metadata[key];
}
