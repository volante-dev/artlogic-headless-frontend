import type {HeaderMode} from "./scroll-reveal-state";
export type HeaderAppearance="immersive"|"standard";

/** This describes the controller's actual placement, not just the route. */
export function effectiveHeaderAppearance(immersive:boolean,mode:HeaderMode="natural"):HeaderAppearance{
 return immersive&&mode==="natural"?"immersive":"standard";
}

/** Closing can be interrupted; only a fully closed/reset menu releases its appearance. */
export function freezeMenuAppearance(frozen:HeaderAppearance|null,effective:HeaderAppearance):HeaderAppearance{
 return frozen??effective;
}
