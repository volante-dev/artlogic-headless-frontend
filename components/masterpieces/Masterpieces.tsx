"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Observer } from "gsap/Observer";
import { ArtworkImage } from "../ArtworkImage";
import { FreshLink } from "../FreshLink";
import { useSiteContent } from "../SiteContentProvider";
import { localizedPath } from "../../lib/i18n/routes";
import type {
  MasterpiecesFeed,
  MasterpieceItem,
} from "../../lib/masterpieces/types";
import { masterpieceCopy } from "../../lib/masterpieces/types";
import { mountMasterpiecesMotion } from "./motion";
import "./Masterpieces.css";
function ArchiveImage({
  item,
  eager = false,
}: {
  item: MasterpieceItem;
  eager?: boolean;
}) {
  const photo = item.media[0],
    root = useRef<HTMLSpanElement>(null),
    [ready, setReady] = useState(eager);
  useEffect(() => {
    const node = root.current;
    if (ready || !node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: Math.min(innerHeight, 900) + "px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready]);
  if (!photo) return null;
  return (
    <span
      ref={root}
      className="archive-image"
      style={{ "--image-ratio": photo.width / photo.height } as CSSProperties}
    >
      {ready && (
        <ArtworkImage
          media={photo}
          title={item.title}
          eager={eager}
          sizes="(max-width:700px) 90vw, 45vw"
          slot={"masterpieces:" + item.id + (eager ? ":hero" : ":plate")}
        />
      )}
    </span>
  );
}
function MasterpieceDescription({item,viewLabel,locale}:{item:MasterpieceItem;viewLabel?:string;locale:string}) {
  const paragraph=useRef<HTMLParagraphElement>(null),[truncated,setTruncated]=useState(false),site=useSiteContent();
  useEffect(()=>{
    const node=paragraph.current;if(!node)return;
    let active=true;
    const measure=()=>{if(active)setTruncated(node.scrollHeight>node.clientHeight+1);};
    measure();const observer=new ResizeObserver(measure);observer.observe(node);
    void document.fonts.ready.then(measure);
    return()=>{active=false;observer.disconnect();};
  },[item.description,locale]);
  return <>
    {item.description&&<p ref={paragraph} lang={locale} className="memory-description">{item.description}</p>}
    <a className="link" href={item.publicAddress.canonicalPath}>
      {truncated?site.messages["presentation.readMore"]:viewLabel}
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 12h18m-6-6 6 6-6 6"/></svg>
    </a>
  </>;
}
export function Masterpieces({ feed }: { feed: MasterpiecesFeed }) {
  const root = useRef<HTMLDivElement>(null),
    site = useSiteContent(),
    copy = masterpieceCopy(feed, site.defaultLocale);
  useGSAP(
    () => {
      if (root.current && feed.items.length)
        return mountMasterpiecesMotion(
          root.current,
          gsap,
          ScrollTrigger,
          ScrollToPlugin,
          Observer,
        );
    },
    { scope: root, dependencies: [feed], revertOnUpdate: true },
  );
  const hero =
      feed.items.find((i) => i.id === feed.configuration.heroId) ??
      feed.items[0],
    groups = [...new Set(feed.items.map((i) => i.passageYear))].map((year) => ({
      year,
      id: "passage-" + (year ?? "undated"),
      items: feed.items.filter((i) => i.passageYear === year),
    }));
  if (!hero)
    return (
      <section className="masterpieces">
        <h1>{copy.title}</h1>
        <p>{site.messages["catalog.empty"]}</p>
      </section>
    );
  const similar = (item: MasterpieceItem) =>
    localizedPath("/contact", feed.locale, site.defaultLocale) +
    "?masterpiece=" +
    encodeURIComponent(item.slug);
  return (
    <div ref={root} className="masterpieces" data-masterpieces>
      <section
        className="opening opening-salle is-cinematic"
        aria-labelledby="masterpieces-title"
      >
        <div className="salle-light" aria-hidden="true" />
        <h1 className="opening-title" id="masterpieces-title">
          <span className="salle-title-motion">
            <span className="salle-title-entrance">{copy.title}</span>
          </span>
        </h1>
        <div className="salle-object-motion">
          <figure className="opening-photo salle-image">
            <ArchiveImage item={hero} eager />
          </figure>
        </div>
        <div className="salle-copy salle-copy-motion">
          <div className="salle-copy-entrance">
            <p className="opening-statement">{copy.heading}</p>
            <p className="opening-prose">{copy.introduction}</p>
          </div>
        </div>
        <div className="salle-entry salle-entry-motion">
          <div className="salle-entry-entrance">
            <a
              className="hero-explore"
              data-year-link
              href={"#" + groups[0]!.id}
            >
              {copy.exploreLabel}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path d="M12 3v18m-5-5 5 5 5-5" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <nav className="chronicle-index" aria-label={copy.yearIndexLabel}>
        <span className="index-label">{copy.yearIndexLabel}</span>
        <div className="index-years">
          {groups.map((g) => (
            <a key={g.id} data-year-link href={"#" + g.id}>
              <span className="index-tick" aria-hidden="true" />
              {g.year ?? copy.undatedLabel}
            </a>
          ))}
        </div>
      </nav>
      <div className="chronicle">
        <div className="chronicle-axis" aria-hidden="true">
          <span className="chronicle-progress" />
        </div>
        {groups.map((g) => (
          <section
            className="memory-chapter"
            id={g.id}
            data-year={g.year ?? "undated"}
            key={g.id}
            aria-labelledby={g.id + "-heading"}
          >
            <div className="memory-date">
              <h2 id={g.id + "-heading"}>{g.year ?? copy.undatedLabel}</h2>
              <span className="date-node" aria-hidden="true" />
            </div>
            {g.items.map((item, index) => (
              <article
                className={"memory-object" + (index % 2 ? " is-reversed" : "")}
                key={item.id}
              >
                <a
                  className="memory-photo"
                  href={item.publicAddress.canonicalPath}
                  aria-label={item.title ?? site.messages["artwork.untitled"]}
                >
                  <ArchiveImage item={item} />
                </a>
                <div className="memory-copy memory-details">
                  <h3>{item.title ?? site.messages["artwork.untitled"]}</h3>
                  <div className="meta">
                    {item.artist && <p>{item.artist}</p>}
                    {item.year && <p>{item.year}</p>}
                  </div>
                  {(item.medium || item.dimensions) && (
                    <p className="detail-line">
                      {item.medium}
                      {item.medium && item.dimensions && <br />}
                      {item.dimensions}
                    </p>
                  )}
                  <MasterpieceDescription item={item} viewLabel={copy.viewLabel} locale={feed.locale}/>
                  <FreshLink className="similar-link" href={similar(item)}>
                    {copy.similarLabel}
                  </FreshLink>
                </div>
              </article>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
