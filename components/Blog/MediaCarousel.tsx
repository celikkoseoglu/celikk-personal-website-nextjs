import styles from "../../stylesheets/components/Blog/MediaCarousel.module.sass";

const {
  autoSizeImage,
  autoSizeMultipleImage,
  horizontalOverflow,
  imageMargin,
  mediaCarousel,
  multipleImage
} = styles;

interface MediaCarouselProps {
  folder: string;
  images: string;
}

const MediaCarousel = ({ folder, images }: MediaCarouselProps) => {
  const imageFileNames = images.split(",");
  const imagesToBeLoaded: string[] = [];

  for (let i = 0; i < imageFileNames.length; i += 1) {
    imagesToBeLoaded.push(`/images/blogPost/${folder}/${imageFileNames[i]}`);
  }

  return (
    <>
      <div
        style={{ textAlign: "center" }}
        className={`${horizontalOverflow} ${mediaCarousel} ${
          imagesToBeLoaded.length > 1 && multipleImage
        }`}
      >
        {imagesToBeLoaded.map((imageRelativeLink, index) =>
          imageRelativeLink.endsWith(".mp4") ? (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video
              className={`${autoSizeImage} ${
                imagesToBeLoaded.length > 1 && autoSizeMultipleImage
              } ${index > 0 && imageMargin}`}
              loop
              autoPlay
              playsInline
              muted
              key={imageRelativeLink}
            >
              <source src={"../.." + imageRelativeLink} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <img
              src={imageRelativeLink}
              alt={imageRelativeLink}
              key={imageRelativeLink}
              className={`${autoSizeImage} ${
                imagesToBeLoaded.length > 1 && autoSizeMultipleImage
              } ${index > 0 && imageMargin}`}
            />
          )
        )}
      </div>
    </>
  );
};

export default MediaCarousel;
