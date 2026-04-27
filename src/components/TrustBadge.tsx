import Image from "next/image";

const TrustBadge = () => {
  const avatars = [
    "/assets/images/avatars/avatar-1.webp",
    "/assets/images/avatars/avatar-2.webp",
    "/assets/images/avatars/avatar-3.webp",
    "/assets/images/avatars/avatar-4.webp",
  ];

  return (
    <div className="flex items-center justify-center gap-3">
      {/* Avatar Stack */}
      <div className="flex -space-x-2.5">
        {avatars.map((src, i) => (
          <div
            key={i}
            className="relative w-9 h-9 rounded-full border-2 border-[#F5FAF6] overflow-hidden shadow-sm"
            style={{ zIndex: avatars.length - i }}
          >
            <Image
              src={src}
              alt={`User ${i + 1}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
        {/* +3K badge */}
        <div
          className="relative w-9 h-9 rounded-full border-2 border-[#F5FAF6] bg-[#E5E5E5] flex items-center justify-center shadow-sm"
          style={{ zIndex: 0 }}
        >
          <span className="text-[10px] font-medium text-[#737373]">3k+</span>
        </div>
      </div>

      {/* Text */}
      <span className="text-[15px] font-medium text-[#555555]">
        Trusted by thousands of healthy families
      </span>
    </div>
  );
};

export default TrustBadge;
