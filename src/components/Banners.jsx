import React from "react";
import Link from "next/link";
import Image from "next/image";

const bannerList = [
  { src: "/Banner1.png", alt: "banner 1", href: "/" },
  { src: "/Banner2.png", alt: "banner 2", href: "/" },
  { src: "/Banner3.png", alt: "banner 3", href: "/" },
];

const Banners = () => {
  return (
    <section className="py-4 bg-white">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bannerList.map((banner, idx) => (
            <Link
              key={idx}
              href={banner.href}
              className="group block overflow-hidden rounded-md"
            >
              <Image
                src={banner.src}
                alt={banner.alt}
                width={420}
                height={220}
                className="w-full h-auto rounded-md transition group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Banners
