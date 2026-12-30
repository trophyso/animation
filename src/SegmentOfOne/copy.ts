import type { LowerThirdProps } from "../VideoKit/LowerThird";
import type { EpisodeThumbnailProps } from "./EpisodeThumbnail";

export const HOSTS: Record<string, LowerThirdProps> = {
  jason: { name: "Jason Louro", role: "Co-founder, Trophy", side: "left", seconds: 4.5 },
  charlie: { name: "Charlie Hopkins-Brinicombe", role: "Co-founder, Trophy", side: "left", seconds: 4.5 },
};

export const EPISODES: Record<string, EpisodeThumbnailProps> = {
  ColineDubaux: { guest: "Coline Dubaux", role: "Senior product manager, Polarsteps", photo: "podcast-guests/coline-dubaux.jpg" },
};
