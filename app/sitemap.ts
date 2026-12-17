import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: "https://dawit.dev",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 1,
        },
        {
            url: "https://dawit.dev/docs",
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        }
    ];
};
