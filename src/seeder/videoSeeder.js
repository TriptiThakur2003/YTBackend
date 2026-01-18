import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Video from "../models/Video.js";
import Channel from "../models/Channel.js";
import User from "../models/User.js";

dotenv.config();

connectDB();

const seedVideos = async () => {
  try {
    // 1️⃣ Find sample user and channel
    const user = await User.findOne();
    const channel = await Channel.findOne({ owner: user._id });

    // 2️⃣ Sample data
    const videos = [
      {
        title: "Rudra Hridaya – The Heart of Shiva | Rare Vedic Upanishad Stotra",
        description: `Experience the sacred power of Rudra Hridaya Upanishad Stotra, a profound Shaivite hymn that reveals Rudra as the eternal presence within the heart (Hridaya).

This stotra is not about outer rituals alone — it is a reminder that Shiva is consciousness itself, residing within all beings.

Inner awakening and self-realization
Calmness, focus, and mental strength
Connection with Lord Shiva beyond form
Meditative listening and daily sadhana`,
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/m9MgaeLb6bU?si=ct842Ly4_-7L5Vkm" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://images.pexels.com/photos/12088462/pexels-photo-12088462.jpeg",
        category: "Music",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "Mukti: A Tormented Soul's Journey into Madness | Hindi Horror Story",
        description: `Delve into the depths of madness in "Mukti," a chilling Hindi psychological thriller.

Follow Arvind as he explores an abandoned mental asylum in Tawang, Arunachal Pradesh — a place filled with whispers, visions, and horror.

A suspenseful Hindi horror audio drama by Bhay Originals.`,
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/oViikD2QeOM?si=ClAewxWBaAZSSO6Z" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://images.pexels.com/photos/396547/pexels-photo-396547.jpeg",
        category: "Horrer",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "I Never Stepped Inside A School Until High School",
        description: `Animated story by MSA about growing up without school education.

Instagram: /my.story.animated
Don't forget to subscribe to MSA Official.`,
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/38HNd8Ojz68?si=YTqE94mOWVoUtbdY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://i.ytimg.com/vi/_Y70X4_sAs8/maxresdefault.jpg",
        category: "Entertainment",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "Craziest Murder Mystery of 2025 - Raat Akeli Hai Explained",
        description: `Inspector Jatil Yadav uncovers a deadly conspiracy after the Bansal family murders.

Movie Explained by Haunting Tube.
Watch on Netflix.`,
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/D5I0ZGEeAtg?si=oT9HgEEKa-f8FcV_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://assets.thehansindia.com/h-upload/2020/08/01/987798-raat-akeli-hai-movie.webp",
        category: "Entertainment",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "Mera Teaching Career - Stand Up Comedy by Aashish Solanki",
        description: `Clean stand-up comedy on school life, teachers vs students, and why Aashish left teaching.

Relatable and family friendly comedy.`,
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/jaMEkbILo2Q?si=Fs4ugVSDXtaTd1oM" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://i.ytimg.com/vi/jaMEkbILo2Q/maxresdefault.jpg",
        category: "Comedy",
        owner: user._id,
        channel: channel._id,
      },
      {
        title: "What If Ludo Was A Person ft. Ashish Chanchlani | Netflix India",
        description: `All's fair in love and ludo 🎲

Netflix's Ludo explained in a fun and creative way with Ashish Chanchlani.`,
        videoUrl: `<iframe width="560" height="315" src="https://www.youtube.com/embed/vv__-0tgAEA?si=gIjycHCTzz7UCuJp" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`,
        thumbnail: "https://i.ytimg.com/vi/9SgRI7-pxns/maxresdefault.jpg",
        category: "Comedy",
        owner: user._id,
        channel: channel._id,
      },
    ];

    // 3️⃣ Insert videos
    const createdVideos = await Video.insertMany(videos);

    // 4️⃣ Add videos to channel
    channel.videos = channel.videos.concat(createdVideos.map((v) => v._id));
    await channel.save();

    console.log("✅ Sample videos seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedVideos();
