import React from "react";

type LogoProps = {
  size?: number;
  width?: number;
  height?: number;
  theme?: "light" | "dark";
  className?: string;
};

const paths = [
  // Lower-right segment
  `M 759 670
   C 730 671 699 687 687 716
   C 670 755 697 800 729 827
   C 750 844 780 858 812 858
   L 984 858
   Q 1000 858 989 841
   L 863 670
   Z`,

  // Main upper segment
  `M 629 355
   C 604 355 587 376 574 397
   L 261 837
   C 251 851 259 858 274 858
   L 394 858
   C 449 858 480 833 507 802
   C 534 772 557 730 585 693
   C 612 658 648 634 687 622
   C 725 611 771 615 821 615
   C 832 615 831 606 824 597
   L 670 378
   C 660 362 646 355 629 355
   Z`,
];

export function Logo({ size = 48, width, height, className }: LogoProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="240 340 770 540"
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      className={className}
      role="img"
      aria-label="AvanPark"
    >
      {paths.map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}

export function LogoIcon(props: LogoProps) {
  return <Logo {...props} />;
}
