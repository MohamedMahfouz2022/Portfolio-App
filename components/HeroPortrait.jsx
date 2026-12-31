import Image from "next/image";

export default function HeroPortrait() {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-[1.15rem]">
      <Image
        src="/hero-portrait.jpg"
        alt="Portrait of Mohamed Mahfouz Moawad, front-end developer"
        fill
        priority
        sizes="(max-width: 639px) 60vw, (max-width: 1023px) 340px, 420px"
        className="object-cover object-top"
      />
    </div>
  );
}
