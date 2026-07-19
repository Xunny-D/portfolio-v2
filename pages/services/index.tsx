import { Fragment } from "react";
import { useInView } from "react-intersection-observer";

import pageKeys from "../../_constants/pageKeys";

import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";
import { ArrowDownIcon } from "@/components/icons";
import ServicesMenu from "@/components/professionalServices/servicesMenu";

export default function DocsPage() {
  const { ref: ref1, inView: inView1 } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  const { ref: ref2, inView: inView2 } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const { ref: ref3, inView: inView3 } = useInView({
    threshold: 0.2,
    triggerOnce: true,
    rootMargin: "0px 0px -150px 0px",
  });

  const { ref: ref4, inView: inView4 } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <DefaultLayout>
      <Fragment key={pageKeys.servicesPage}>
        <section className="min-h-full md:min-h-screen flex flex-col gap-6 items-center pt-[3vh] mx-auto">
          <img
            alt=""
            className="max-w-[min(95vw,1200px)] max-h-[48vh] w-auto h-auto [filter:contrast(1.25)_brightness(0.95)] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_95%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_95%)]"
            src="/resources/pictures/forHire.jpg"
          />
          <div className="w-fit">
            <div
              ref={ref1}
              className={`
                ${title({ size: "mdSmaller" })}
                 !inline-block !text-[clamp(1.25rem,2.5vw,3rem)] !leading-tight text-[#f6f6f6] h-fit ${inView1 && "animate-typewriter"} ease-in-out overflow-hidden whitespace-nowrap ${!inView3 && "border-r-2 border-slate-300"}`}
            >
              {inView1 && (
                <>
                  Here&apos;s a menu of my{" "}
                  <span
                    className={
                      title({ size: "mdSmaller" }) +
                      " text-[#ef4742] !text-[clamp(1.25rem,2.5vw,3rem)] !leading-tight"
                    }
                  >
                    services
                  </span>
                </>
              )}
            </div>
          </div>
          <ArrowDownIcon
            ref={ref2}
            className={`${inView2 ? "animate-appearance-in-bounce-delay2s" : " "} opacity-0 ease-in-out mx-auto w-[6vw] h-[6vh]`}
          />
        </section>
        <section
          className={`flex flex-col gap-[8vh] items-center w-fit mx-auto mt-[40vh] md:mt-0`}
        >
          <ServicesMenu
            inViewPropOne={inView3}
            inViewPropTwo={inView4}
            refPropOne={ref3}
            refPropTwo={ref4}
          />
        </section>
      </Fragment>
    </DefaultLayout>
  );
}
