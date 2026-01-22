import { useState } from "react";
import { X } from "lucide-react";

// Import gallery images
import dentalImg from "@/assets/gallery/dental.jpg";
import labImg from "@/assets/gallery/lab.jpg";
import pharmacyImg from "@/assets/gallery/pharmacy.jpg";
import receptionImg from "@/assets/gallery/reception.jpg";
import wardImg from "@/assets/gallery/ward.jpg";

const galleryImages = [
  {
    id: 1,
    src: receptionImg,
    title: "Reception",
    description: "Welcome to our modern and comfortable reception area",
  },
  {
    id: 2,
    src: dentalImg,
    title: "Dental Room",
    description: "Modern dental equipment and comfortable patient care",
  },
  {
    id: 3,
    src: labImg,
    title: "Laboratory",
    description: "State-of-the-art diagnostic testing facility",
  },
  {
    id: 4,
    src: pharmacyImg,
    title: "Pharmacy",
    description: "Well-stocked pharmacy with quality medications",
  },
  {
    id: 5,
    src: wardImg,
    title: "Ward",
    description: "Clean and comfortable patient rooms for inpatient care",
  },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Facility
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Take a look inside our modern, well-equipped medical centre
          </p>
          <div className="w-20 h-1 bg-accent mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              onClick={() => setSelectedImage(image)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-lg"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground">
                  <h3 className="font-semibold text-lg">{image.title}</h3>
                  <p className="text-sm text-primary-foreground/80">{image.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-primary-foreground hover:text-accent transition-colors"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <div
            className="max-w-4xl w-full bg-card rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto max-h-[70vh] object-contain"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-foreground">{selectedImage.title}</h3>
              <p className="text-muted-foreground mt-2">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GallerySection;