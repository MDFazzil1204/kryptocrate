
export type ThemeMode = "light" | "dark" | "system";

export type AppSection =
  | "Overview"
  | "My Files"
  | "Recent"
  | "Shared"
  | "Starred"
  | "Trash";

export type FileKind =
  | "Folder"
  | "Document"
  | "Image"
  | "PDF";

export type ViewMode = "grid" | "list";

export interface CloudFile {
  id: string;
  name: string;
  kind: FileKind;
  modified: string;
  size: string;
  location: string;
  starred: boolean;
  shared: boolean;
  description?: string;
}

export interface StorageProvider {
  id: string;
  name: string;
  connected: boolean;
  totalStorage?: number;
  usedStorage?: number;
}
