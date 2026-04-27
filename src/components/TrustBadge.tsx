import Image from "next/image";

const TrustBadge = () => {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-4">
        <div className="flex -space-x-3">
          {[
            "/assets/olive/04.png",
            "/assets/olive/20.png",
            "/assets/olive/03.png",
          ].map((img, i) => (
            <div key={i} className="relative w-10 h-10 rounded-full border-2 border-olive-light overflow-hidden shadow-sm">
              <Image 
                src={img} 
                alt={`User ${i + 1}`} 
                fill 
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="text-[15px] font-medium text-gray-500">
          Trusted by thousands of healthy families
        </div>
      </div>
    </div>

  );
};


export default TrustBadge;
