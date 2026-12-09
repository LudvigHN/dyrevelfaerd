import Image from "next/image";

export default function TestImage() {
  return (
    <div>
      <h1>Image test</h1>
      <Image
        src="/logo.png"
        width={200}
        height={200}
        alt="Test logo"
      />
    </div>
  );
}