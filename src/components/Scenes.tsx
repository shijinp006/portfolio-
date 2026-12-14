import type { ReactNode } from "react";
import Image from "next/image";
import { CodeLines, NeonCode, Palm, Spider, Towers, Web } from "./Art";

/** Slanted comic side panel with a black gutter; `children` is the art inside it. */
function SidePanel({ side, children }: { side: "l" | "r"; children: ReactNode }) {
  return (
    <div className={`scene__side scene__side--${side}`} aria-hidden="true">
      <div className="scene__side-fill">{children}</div>
    </div>
  );
}

/** Teal comic-poster city, like the city panel in the hero poster. */
export function CityScene() {
  return (
    <>
      <div className="scene__sky" />
      <Towers className="scene__towers" />
      <div className="scene__ground" />
      <div className="scene__dots" />
      <SidePanel side="l">
        <Palm className="scene__palm" />
      </SidePanel>
      <SidePanel side="r">
        <Palm className="scene__palm" flip />
      </SidePanel>
    </>
  );
}

/** One monitor on the desk, showing code. */
function Monitor({ className = "" }: { className?: string }) {
  return (
    <div className={`dev__monitor ${className}`}>
      <div className="dev__screen">
        <CodeLines rows={12} />
      </div>
      <span className="dev__stand" />
    </div>
  );
}

/** Photo of you at the desk from behind, lit red on one side and blue on the other. */
export function DeskScene() {
  return (
    <>
      <Image src="/scene-dev-desk.webp" alt="" fill sizes="100vw" className="desk__photo" />
      <div className="desk__tint" />
      <div className="desk__shade" />
      <div className="scene__ground" />
      <div className="dev__scan" />
    </>
  );
}

/** Drawn neon developer room: LED shelves, a "</>" sign, monitors full of code. */
export function RoomScene() {
  return (
    <>
      <div className="dev__wall" />
      <div className="dev__shelf dev__shelf--l" />
      <div className="dev__shelf dev__shelf--r" />
      <p className="dev__words" aria-hidden="true">
        Code.
        <br />
        Build.
        <br />
        Innovate.
      </p>
      <div className="dev__sign" aria-hidden="true">
        <NeonCode className="dev__sign-icon" />
        <span className="dev__sign-text">Developer</span>
      </div>
      <div className="dev__desk" aria-hidden="true">
        <Monitor className="dev__monitor--l" />
        <span className="dev__keyboard" />
        <Monitor className="dev__monitor--r" />
        <span className="dev__desk-top" />
      </div>
      <div className="scene__ground" />
      <div className="dev__scan" />
      <SidePanel side="l">
        <div className="dev__tall-screen">
          <CodeLines />
        </div>
      </SidePanel>
      <SidePanel side="r">
        <div className="dev__tower">
          <span className="dev__fan" />
          <span className="dev__fan" />
          <span className="dev__fan" />
        </div>
      </SidePanel>
    </>
  );
}

/** Red-and-blue web-slinger night: big moon, a dangling spider, webs and comic action lines. */
export function SpiderScene() {
  return (
    <>
      <div className="spider__sky" />
      <div className="spider__burst" />
      <div className="spider__moon" />
      <Towers className="scene__towers" tone="night" />
      <div className="scene__ground" />
      <div className="spider__dots" />
      <div className="spider__hang" aria-hidden="true">
        <span className="spider__thread" />
        <Spider className="spider__bug" />
      </div>
      <SidePanel side="l">
        <Web className="spider__web" />
      </SidePanel>
      <SidePanel side="r">
        <Web className="spider__web" />
      </SidePanel>
    </>
  );
}
