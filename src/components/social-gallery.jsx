
const images = [
    "https://picsum.photos/400/500?1",
    "https://picsum.photos/400/500?2",
    "https://picsum.photos/400/500?3",
  ]
  
  export default function Gallery() {
    return (
      <div className="overflow-x-auto">
      <div className="flex gap-4 min-w-max">
        {images.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="gallery"
            className="
              w-full-width-container-[420px]
              object-cover
              rounded-2xl
              flex-shrink-0
            "
          />
        ))}
      </div>
    </div>
    )
  }