// src/data/products.ts

export interface Product {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  cardImage?: string;
  alt: string;
  features: { name: string; icon: string }[];
  demoVideoUrl?: string;
  brochurePath?: string; // path to PDF in /public folder, e.g. "/brochures/vitaverse.pdf"
}

export const products: Product[] = [
  {
    slug: "vitaverse",
    title: "VitaVerse",
    description:
      "Play Your Way To Heal. A gamified XR rehabilitation ecosystem designed to make physical therapy engaging, measurable, and effective for locomotory disabilities.",
    longDescription:
      "VitaVerse transforms physical therapy into an engaging, gamified experience. Our XR rehabilitation ecosystem is specifically designed for locomotory disabilities, offering personalized exercise plans, real-time feedback, and high-retention gameplay that makes healing fun and measurable.",
    image: "/vitaVerse-background.png",
    cardImage: "/product-thumbnails/vitaverse.webp",
    alt: "Patient using Vita Verse XR rehabilitation system",
    demoVideoUrl: "https://www.youtube.com/embed/_gDz_bvnWl0",
    brochurePath: "/brochures/vitaverse.pdf", // place your PDF at public/brochures/vitaverse.pdf
    features: [
      { name: "Personalized Therapy Plans", icon: "ClipboardCheck" },
      { name: "Gamified Exercises for High Retention", icon: "Gamepad" },
      { name: "Real-time Performance Analytics", icon: "BarChart" },
      { name: "Safe, Controlled Virtual Environments", icon: "ShieldCheck" },
    ],
  },
  {
    slug: "3d-archivistawalk",
    title: "3D ArchiVistaWalk",
    description:
      "Visualize, explore and experience spaces before they are built. 3D ArchiVistaWalk combines high-fidelity architectural visualization with immersive VR building walkthroughs, helping clients understand apartment designs before construction.",
    longDescription:
      "3D ArchiVistaWalk brings architectural visualization and immersive virtual exploration together in one experience. We create high-fidelity 3D apartment models, detailed building elevations and realistic visual presentations that help clients understand a property's design, proportions and spaces before construction begins. Through an immersive VR walkthrough, clients can step inside the proposed building and explore its planned spaces from a first-person perspective. By bringing 3D visualization and VR exploration together, ArchiVistaWalk helps turn architectural plans into experiences people can see, understand and explore.",
    image: "/Archivista_logo.png",
    cardImage: "/product-thumbnails/archivistawalk.webp",
    alt: "3D ArchiVistaWalk logo representing architectural visualization and immersive VR building walkthroughs",
    demoVideoUrl:
      "https://www.youtube.com/embed/x4D5PVaoqBA?si=ZVSYGbn__4Dyt9DG",
    brochurePath: undefined, // Add the public PDF path when the ArchiVistaWalk brochure is available.
    features: [
      { name: "High-Fidelity 3D Architectural Models", icon: "Building2" },
      { name: "Detailed Elevations & Realistic Renders", icon: "Eye" },
      { name: "Immersive VR Building Walkthroughs", icon: "Glasses" },
      { name: "Pre-Construction Space Exploration", icon: "Sparkles" },
    ],
  },
  {
    slug: "immersa",
    title: "Immersa",
    description:
      "Redefining brand presence with Advanced Digital Advertising using Holographic Projection.",
    longDescription:
      "Immersa elevates your brand with Advanced Digital Advertising using cutting-edge Holographic Projection. We create attention-grabbing, 3D marketing experiences that stop customers in their tracks, offering a futuristic way to visualize products and tell your brand story.",
    image: "/immersafinalimage.png",
    cardImage: "/product-thumbnails/immersa.webp",
    alt: "Holographic advertising display in a modern setting",
    demoVideoUrl:
      "https://www.youtube.com/embed/Bj_4MU047iU?si=aTFnUEPcImdQur2A",
    brochurePath: "/immersaBrochure.pdf",
    features: [
      { name: "Holographic 3D Projection", icon: "Monitor" },
      { name: "Interactive Brand Storytelling", icon: "Zap" },
      { name: "High-Impact Visual Marketing", icon: "Megaphone" },
      { name: "Futuristic Product Displays", icon: "Box" },
    ],
  },
  {
    slug: "indicdrive-xr",
    title: "IndicDrive XR",
    description:
      "Master Every Road. India's first XR-powered driving simulator built for the chaos, complexity, and character of real Indian roads — for both professional training and immersive gaming.",
    longDescription:
      "IndicDrive XR is a dual-purpose Extended Reality driving simulator engineered specifically for the unique challenges of Indian road conditions. Whether you're a driving school, fleet operator, or a gamer craving hyper-realistic Indian street action, IndicDrive XR delivers. The training module draws on peer-reviewed research to replicate the unpredictable dynamics of Indian traffic — dense heterogeneous vehicles, sudden jaywalkers, waterlogged potholes, monsoon visibility drops, and wrong-side overtakes — giving learner drivers safe, repeatable exposure to high-risk scenarios before they ever touch a real road. The gaming module flips the script: same hyper-authentic environments, now tuned for adrenaline — open-world Indian cities, highway drag circuits, mountain ghat runs, and multiplayer traffic-weaving challenges. One platform. Two experiences. Zero compromise on realism.",
    image: "/indicdrive-xr-background.png",
    cardImage: "/product-thumbnails/indicdrive-xr.webp",
    alt: "Driver immersed in IndicDrive XR simulator experiencing Indian road conditions",
    demoVideoUrl: "", // add your demo video URL here
    brochurePath: "/brochures/indicdrive-xr.pdf", // place your PDF at public/brochures/indicdrive-xr.pdf
    features: [
      { name: "Authentic Indian Road & Traffic Simulation", icon: "MapPin" },
      { name: "High-Risk Scenario Training Modules", icon: "AlertTriangle" },
      { name: "Immersive XR Gaming with Open-World India", icon: "Gamepad2" },
      { name: "Real-time Driver Performance Analytics", icon: "BarChart2" },
      { name: "Dynamic Weather & Monsoon Environments", icon: "CloudRain" },
      { name: "Multiplayer & Competitive Racing Modes", icon: "Trophy" },
    ],
  },
];
