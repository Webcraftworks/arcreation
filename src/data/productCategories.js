function productImages(folder, prefix, count, extension) {
  return Array.from(
    { length: count },
    (_, index) => `/products/${folder}/${prefix}${index + 1}.${extension}`,
  );
}

const productCategories = [
  {
    slug: "caps",
    title: "Caps & Headwear",
    description:
      "Branded caps for company teams, outdoor campaigns and event merchandise.",
    imageRatio: "landscape",
    images: productImages("Caps", "cap", 7, "jpg"),
  },
  {
    slug: "bags-accessories",
    title: "Bags & Accessories",
    description:
      "Branded bags and accessories for corporate teams, gifting and promotional events.",
    imageRatio: "landscape",
    images: productImages(
      "Bags & Accessories/Bags-Accessories",
      "Bags-Accessories",
      8,
      "jpeg",
    ),
  },
  {
    slug: "corporate-kits",
    title: "Corporate Kits",
    description:
      "Thoughtfully assembled kits for employee onboarding, team milestones and business gifting.",
    imageRatio: "portrait",
    images: productImages("Corporate-Kit", "corporate", 4, "jpg"),
  },
  {
    slug: "promotional-merchandise",
    title: "Promotional Merchandise",
    description:
      "Branded merchandise and useful everyday products for campaigns, teams and business events.",
    imageRatio: "landscape",
    images: productImages("Cotegoery", "cotegoery", 13, "jpeg"),
    homeServiceProductNumbers: [4, 5, 6, 7],
  },
  {
    slug: "formal-shirts",
    title: "Formal Shirts",
    description:
      "Professional shirts for coordinated teams, office wear and corporate events.",
    imageRatio: "portrait",
    images: productImages("Formal-Shirts", "formal-shirt", 6, "jpeg"),
  },
  {
    slug: "hoodies",
    title: "Hoodies",
    description:
      "Comfortable branded layers for team apparel, campus events and merchandise.",
    imageRatio: "portrait",
    images: productImages("Hoodies", "hoodie", 9, "jpeg"),
  },
  {
    slug: "polo-t-shirts",
    title: "Polo T-Shirts",
    description:
      "Smart-casual branded apparel for teams, uniforms and promotional use.",
    imageRatio: "portrait",
    images: productImages("Polo-T-shirt", "polo-t-shirt", 4, "jpg"),
  },
  {
    slug: "round-neck-t-shirts",
    title: "Round-Neck T-Shirts",
    description:
      "Versatile branded tees for events, campaigns and everyday team wear.",
    imageRatio: "portrait",
    images: productImages("Round-Neck-T-shirt", "round-neck-t-shirt", 5, "jpeg"),
  },
];

export default productCategories;
