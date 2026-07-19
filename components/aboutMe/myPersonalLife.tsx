import { Card, CardHeader, CardFooter } from "@heroui/react";
import NextImage from "next/image";

import { title } from "@/components/primitives";
import greenery from "@/public/resources/pictures/greenery.jpg";
import meAndGf from "@/public/resources/pictures/meAndGf.jpg";
import longBoardingPersonal from "@/public/resources/pictures/longboarding.jpg";
import baking from "@/public/resources/pictures/baking.png";
import patteSo from "@/public/resources/pictures/patteSo.jpg";
import catCry from "@/public/resources/pictures/catCry.jpg";
import catHello from "@/public/resources/pictures/catHello.jpg";
import gfCat from "@/public/resources/pictures/gfCat.jpg";

const imageSizes = "(min-width: 1024px) 25vw, 80vw";

interface MyPersonalLifeProps {
  refPropOne: React.Ref<HTMLDivElement>;
  refPropTwo: React.Ref<HTMLDivElement>;
  inViewPropOne: boolean;
  inViewPropTwo: boolean;
}

export default function MyPersonalLife({
  refPropOne,
  refPropTwo,
  inViewPropOne,
  inViewPropTwo,
}: MyPersonalLifeProps) {
  return (
    <>
      <section className="flex flex-col lg:gap-[6vh] h-fit">
        <div
          ref={refPropOne}
          className={`${title()} ${inViewPropOne && "animate-typewriter"} mx-auto ease-in-out overflow-hidden whitespace-nowrap ${"border-r-2 border-slate-300"} max-w-fit`}
        >
          {inViewPropOne && "Life Outside of Work"}
        </div>
        <div
          ref={refPropTwo}
          className={` ${inViewPropTwo && "animate-transitionFromBottom ease-in-out"}} opacity-0 grid grid-cols-1 grid-rows-32 lg:grid-cols-8 lg:grid-rows-2 sm:w-[50vw] lg:w-[90vw] lg:h-[100vh] xl:w-[75vw] gap-[3em] px-[10vw] py-[3vh] sm:p-[4em]`}
        >
          <>
            {/* Greenery */}
            <Card className="bg-black col-span-1 row-span-1 lg:col-span-2">
              <CardHeader className="bg-white/80 top-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">
                  Software Engineer in the wild
                </p>
              </CardHeader>
              <NextImage
                alt="Software Engineer in the wild"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={greenery}
              />
            </Card>
            {/* Creme Brulee */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <CardHeader className="bg-white/80 top-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">Me serving guests</p>
              </CardHeader>
              <NextImage
                alt="Me serving guests"
                className="object-scale-down w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={baking}
              />
            </Card>
            {/* Pate So */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <CardHeader className="bg-white/80 top-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">Vietnamese Bánh Patê Sô</p>
              </CardHeader>
              <NextImage
                alt="Vietnamese Bánh Patê Sô"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={patteSo}
              />
            </Card>
            {/* Longboard */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <CardHeader className="bg-white/80 top-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">My skater boy dreams</p>
              </CardHeader>
              <NextImage
                alt="My skater boy dreams"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={longBoardingPersonal}
              />
            </Card>
            {/* Me and Gf */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <NextImage
                alt="My bestfriend and gf :)"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={meAndGf}
              />
              <CardFooter className="bg-white/80 bottom-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">My bestfriend and gf :)</p>
              </CardFooter>
            </Card>
            {/* Gf and cat */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <NextImage
                alt="My girlfriend and our cat"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={gfCat}
              />
              <CardFooter className="bg-white/80 bottom-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">My girlfriend and our cat</p>
              </CardFooter>
            </Card>
            {/* Cat hello */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <NextImage
                alt="Our adorable cat, Newton"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={catHello}
              />
              <CardFooter className="bg-white/80 bottom-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">Our adorale cat, Newton</p>
              </CardFooter>
            </Card>
            {/* Cat cry */}
            <Card className="bg-black row-span-1 lg:col-span-2">
              <NextImage
                alt="Apparently cats can cry from onions"
                className="object-cover w-full h-full"
                placeholder="blur"
                sizes={imageSizes}
                src={catCry}
              />
              <CardFooter className="bg-white/80 bottom-0 border-t-1 border-zinc-100/50 z-30 absolute flex justify-center">
                <p className="text-black text-sm">
                  Apparently cats can cry from onions
                </p>
              </CardFooter>
            </Card>
          </>
        </div>
      </section>
    </>
  );
}
