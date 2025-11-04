export interface TagGroup {
  name: string;
  pattern: string;
}

export interface Repository {
  id: string;
  name: string;
  url: string;
  tagGroups: TagGroup[];
}

export interface Config {
  repositories: Repository[];
}

export interface Tag {
  name: string;
  date: string;
  url: string;
}