import { Card, CardFooter, Image } from "@heroui/react";

import { title } from "@/components/primitives";
import avanadePic from "@/public/resources/pictures/Avanade.png";
import tealLogo from "@/public/resources/pictures/tealLogo.png";
import PnnlLogo from "@/public/resources/pictures/PnnlLogo.png";
import aspenLogo from "@/public/resources/pictures/aspenLogo.png";
import unitedLogo from "@/public/resources/pictures/unitedLogo.png";

interface ProfessionalWorkExpProps {
  refPropOne: React.Ref<HTMLDivElement>;
  refPropTwo: React.Ref<HTMLDivElement>;
  outerViewRef: boolean;
  inViewPropOne: boolean;
  inViewPropTwo: boolean;
}

const cardClass =
  "bg-black h-[18em] md:h-[16em] flex flex-col border-small border-default-200 hover:shadow-lg hover:shadow-default-500 hover:transition-shadow transition-all ease-in-out will-change-transform";

const imgWrapClass =
  "shrink-0 h-[11em] w-full bg-black overflow-hidden flex items-center justify-center";

const imgClass = "object-scale-down h-full w-full z-0";

const footerClass =
  "bg-black flex-1 flex flex-col justify-center items-center text-center";

export default function ProfessionalWorkExp({
  refPropOne,
  refPropTwo,
  outerViewRef,
  inViewPropOne,
  inViewPropTwo,
}: ProfessionalWorkExpProps) {
  return (
    <>
      <section className="flex flex-col gap-[1vh] h-fit w-fit mx-auto">
        <div
          ref={refPropOne}
          className={`${title({ size: "mdSmaller" })} ${inViewPropOne && "animate-typewriter"} ease-in-out overflow-hidden whitespace-nowrap ${!outerViewRef && "border-r-2 border-slate-300"} max-w-fit mx-auto`}
        >
          {inViewPropOne && "Professional Work Experiences"}
        </div>
        <div
          ref={refPropTwo}
          className={` ${inViewPropTwo && "animate-transitionFromBottom ease-in-out"}} opacity-0 mx-auto grid grid-cols-2 gap-[4vw] w-full px-[6vw] py-[6vh] sm:w-[40em] sm:p-[4em]`}
        >
          <>
            <Card className={cardClass}>
              <div className={imgWrapClass}>
                <Image
                  removeWrapper
                  alt="Card background"
                  className={`${imgClass} scale-105`}
                  src={avanadePic.src}
                />
              </div>
              <CardFooter className={footerClass}>
                <h4 className="font-bold text-medium">
                  Senior Software Analyst
                </h4>
              </CardFooter>
            </Card>
            <Card className={cardClass}>
              <div className={imgWrapClass}>
                <Image
                  removeWrapper
                  alt="Card background"
                  className={`${imgClass} scale-75`}
                  src={tealLogo.src}
                />
              </div>
              <CardFooter className={footerClass}>
                <h4 className="font-bold text-medium">
                  Embedded Software Engineer
                </h4>
              </CardFooter>
            </Card>
            <Card className={cardClass}>
              <div className={imgWrapClass}>
                <Image
                  removeWrapper
                  alt="Card background"
                  className={`${imgClass} scale-75`}
                  src={aspenLogo.src}
                />
              </div>
              <CardFooter className={footerClass}>
                <h4 className="font-bold text-medium">Software Engineer</h4>
              </CardFooter>
            </Card>
            <Card className={cardClass}>
              <div className={imgWrapClass}>
                <Image
                  removeWrapper
                  alt="Card background"
                  className={`${imgClass} scale-105`}
                  src={PnnlLogo.src}
                />
              </div>
              <CardFooter className={footerClass}>
                <h4 className="font-bold text-medium">Software Engineer II</h4>
              </CardFooter>
            </Card>
            <Card
              className={`${cardClass} col-span-2 w-[calc(50%-2vw)] mx-auto`}
            >
              <div className="shrink-0 h-[12em] w-full bg-black overflow-hidden flex items-center justify-center">
                <Image
                  removeWrapper
                  alt="Card background"
                  className="object-contain h-full w-full z-0 scale-[1.3]"
                  src={unitedLogo.src}
                />
              </div>
              <CardFooter className={footerClass}>
                <h4 className="font-bold text-medium">Full Stack Engineer</h4>
                <h4 className="font-bold text-medium">(Current Role)</h4>
              </CardFooter>
            </Card>
          </>
        </div>
      </section>
    </>
  );
}
