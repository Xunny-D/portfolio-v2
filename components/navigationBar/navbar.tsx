import {
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarMenuItem,
} from "@heroui/navbar";
import { useState } from "react";
import { Link } from "@heroui/link";
import NextLink from "next/link";
import { useRouter } from "next/router";
import clsx from "clsx";

import { VariantNavBar } from "./variantComponents/variantNavBar";

import { siteConfig } from "@/config/site";
import { LinkedInIcon, GithubIcon } from "@/components/icons";
import ContactModal from "@/components/contact";
import useScrollNavReposition from "@/hooks/useScrollNavReposition";

export const Navbar = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const router = useRouter();
  const isHomePage = router.pathname === "/";

  const navBarDesign = useScrollNavReposition(700);

  const iconMenuGap = navBarDesign === "regular" ? "gap-4" : "gap-8";

  return (
    <VariantNavBar design={navBarDesign} onMenuOpenChange={setIsMenuOpen}>
      <NavbarContent
        className={`basis-1/5 ${navBarDesign === "regular" ? "sm:flex-1" : "sm:basis-full"}`}
        justify="center"
      >
        {navBarDesign === "mobile" && (
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="pb-[40px]"
          />
        )}

        <div
          className={`${navBarDesign === "mobile" ? "hidden" : "flex"} gap-[clamp(0.4rem,4vw,4rem)] justify-evenly`}
        >
          {siteConfig.navItems.map((item) => (
            <NavbarItem
              key={item.href}
              className="border-b-2 border-slate-300 text-default-500 hover:text-default-900 text-[clamp(0.7rem,1.75vw,1.5rem)]"
            >
              <NextLink
                className={clsx(
                  "data-[active=true]:text-primary data-[active=true]:font-medium",
                )}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
          <NavbarItem
            key="/contact"
            className="border-b-2 border-slate-300 text-default-500 hover:text-default-900 text-[clamp(0.7rem,1.75vw,1.5rem)]"
          >
            <Link
              className={
                clsx(
                  "data-[active=true]:text-primary data-[active=true]:font-medium",
                ) +
                " text-default-500 hover:text-default-900 text-unset cursor-pointer"
              }
              onPress={() => setIsModalOpen(true)}
            >
              Contact
              <ContactModal
                openModal={isModalOpen}
                onClose={handleCloseModal}
              />
            </Link>
          </NavbarItem>
        </div>
      </NavbarContent>

      <NavbarContent
        className={
          navBarDesign === "regular"
            ? "hidden sm:flex shrink-0"
            : `flex basis-full absolute top-[65vh] sm:top-[8vh] sm:block${navBarDesign === "mobile" && !isHomePage ? " hidden" : ""}`
        }
        justify="center"
      >
        <NavbarItem className={`flex ${iconMenuGap}`}>
          <Link isExternal href={siteConfig.links.linkedin} title="LinkedIn">
            <LinkedInIcon className="text-default-500 hover:text-default-900 w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]" />
          </Link>
          <Link isExternal href={siteConfig.links.github} title="GitHub">
            <GithubIcon className="text-default-500 hover:text-default-900 w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]" />
          </Link>
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="mt-[2vh]">
        {siteConfig.navMenuItems.map((item) => (
          <NavbarMenuItem
            key={item.href}
            className="border-b-2 border-slate-300 text-default-500 hover:text-default-900 text-2xl font-fixedsys"
          >
            <NextLink
              className={clsx(
                "data-[active=true]:text-primary data-[active=true]:font-medium",
              )}
              href={item.href}
            >
              {item.label}
            </NextLink>
          </NavbarMenuItem>
        ))}
        <NavbarMenuItem
          key="/contact"
          className="border-b-2 border-slate-300 text-default-500 hover:text-default-900 text-2xl font-fixedsys"
        >
          <Link
            className={
              clsx(
                "data-[active=true]:text-primary data-[active=true]:font-medium",
              ) +
              " text-default-500 hover:text-default-900 text-unset cursor-pointer"
            }
            onPress={() => setIsModalOpen(true)}
          >
            Contact
            <ContactModal openModal={isModalOpen} onClose={handleCloseModal} />
          </Link>
        </NavbarMenuItem>
      </NavbarMenu>
    </VariantNavBar>
  );
};
