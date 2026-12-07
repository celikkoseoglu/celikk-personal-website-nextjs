import { useEffect, useState } from "react";
import styles from "../../stylesheets/components/Section/Landing.module.sass";
import Container from "../Util/Container";
import Hero from "../Hero";
import { isIPad13 } from "react-device-detect";
import NoSSR from "../Util/NoSSR";
import ArrowAnimation from "../Animations/ArrowAnimation";
import { debounce } from "../../utils/Limitors";
import hero from "../../data/hero.json";

const { heroContainer, arrowMargin, arrowSize, heroBackground } = styles;

const imagePaths = [
  "/images/hero/balcony.jpg",
  "/images/hero/beachCoding.jpg",
  "/images/hero/cliffWalking.jpg",
  "/images/hero/kayaking.jpg",
  "/images/hero/wallAnkara.jpg",
  "/images/hero/wallLondon.jpg"
];

let windowInnerWidth = 0;

interface LandingProps {
  id: string;
  arrowAnimationReference: string;
}

const Landing = ({ id, arrowAnimationReference }: LandingProps) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    const handleResize = () => {
      const currentWindowInnerWidth = window.innerWidth;
      if (currentWindowInnerWidth !== windowInnerWidth) {
        windowInnerWidth = currentWindowInnerWidth;
        const windowInnerHeight = window.innerHeight;
        document.documentElement.style.setProperty(
          "--windowInnerHeight",
          `${windowInnerHeight}px`
        );
      }
    };

    let onResize: (() => void) | null = null;
    if (isIPad13) {
      handleResize();
      onResize = debounce(handleResize);
      window.addEventListener("resize", onResize);
    }

    const randomLandingImageNumber = Math.floor(
      Math.random() * imagePaths.length
    );
    setImageUrl(imagePaths[randomLandingImageNumber]);

    return () => {
      if (onResize) {
        window.removeEventListener("resize", onResize);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const basicPrerender = (
    <header
      id={id}
      style={
        imageUrl
          ? {
              backgroundImage: `url(${imageUrl})`
            }
          : undefined
      }
      className={`${heroBackground}`}
    >
      <Container className={heroContainer}>
        <Hero
          introHeading={hero.introHeading}
          introLeadIn={hero.introLeadIn}
          resumeButtonText={hero.resumeButtonText}
          resumeLink={hero.resumeButtonLink}
        />
      </Container>

      <NoSSR>
        <ArrowAnimation
          className={`${arrowMargin} ${arrowSize}`}
          reference={arrowAnimationReference}
        />
      </NoSSR>
    </header>
  );

  return basicPrerender;
};

export default Landing;
