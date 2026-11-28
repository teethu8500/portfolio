import Image from "next/image";
import portrait from "../public/assets/portrait.png";

export default function Portrait({ className, small = false }) {
  return (
    <Image
      className={className}
      src={portrait}
      alt={small ? "" : "Teethu Babu Attuluri"}
      sizes={small ? "38px" : "(max-width: 375px) 178px, (max-width: 430px) 220px, 240px"}
      loading="eager"
    />
  );
}
