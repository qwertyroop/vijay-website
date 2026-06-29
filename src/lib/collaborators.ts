import collaboratorsData from "@/data/collaborators.json";

export type Collaborator = {
  name: string;
  username: string;
  instagram: string;
};

export const collaborators = collaboratorsData as Collaborator[];

export function getCollaboratorAvatarUrl(username: string) {
  return `/assets/collaborators/${encodeURIComponent(username)}.jpg`;
}
