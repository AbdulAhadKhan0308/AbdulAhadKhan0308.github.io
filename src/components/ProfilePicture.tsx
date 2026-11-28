const sizes = {
  sm: "size-8 rounded-lg",
  lg: "size-20 rounded-2xl sm:size-24",
};

export function ProfilePicture({ size }: { size: keyof typeof sizes }) {
  return (
    <img
      src="img/pic.png"
      alt=""
      aria-hidden="true"
      width={size === "sm" ? 32 : 96}
      height={size === "sm" ? 32 : 96}
      className={`shrink-0 object-cover ${sizes[size]}`}
    />
  );
}
