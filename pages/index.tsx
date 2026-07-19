import { Fragment } from "react";

import pageKeys from "../_constants/pageKeys";

import { title } from "@/components/primitives";
import DefaultLayout from "@/layouts/default";

export default function IndexPage() {
  return (
    <DefaultLayout>
      <Fragment key={pageKeys.mainPage}>
        <section className="flex flex-col items-center gap-6 min-h-[70vh] sm:min-h-screen pt-[3vh]">
          <img
            alt=""
            className="max-w-[min(95vw,1200px)] max-h-[50vh] w-auto h-auto"
            src="/resources/pictures/hello.jpg"
          />
          <div className="w-fit">
            <div className="animate-typewriterSlow ease-in-out overflow-hidden whitespace-nowrap border-r-2 border-slate-300 h-fit">
              <div
                className={
                  title() +
                  " text-neutral-300 !text-[clamp(1.5rem,3vw,3rem)] !leading-tight"
                }
              >
                My name is{" "}
                <span
                  className={
                    title() +
                    " text-[#eb32a4] !text-[clamp(1.5rem,3vw,3rem)] !leading-tight"
                  }
                >
                  Danny
                </span>
              </div>
            </div>
          </div>
        </section>
      </Fragment>
    </DefaultLayout>
  );
}
