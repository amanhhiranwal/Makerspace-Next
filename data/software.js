// "Industry Grade Software" grid: two rows of categories, each with tool icons.
const S = "/images/makerspace/software";

export const softwareRows = [
  [
    {
      title: "Maker Tools",
      width: "col-lg-5",
      tools: [
        { name: "Tinkercad", icon: `${S}/maker-tools/image-1.png` },
        { name: "Arduino", icon: `${S}/maker-tools/image-2.png` },
        { name: "Microbit", icon: `${S}/maker-tools/micro.png` },
        { name: "Cuba", icon: `${S}/maker-tools/cuba.png` },
        { name: "Hatch XR", icon: `${S}/maker-tools/wing.png` },
      ],
    },
    {
      title: "Multimedia",
      width: "col-lg-2",
      tools: [
        { name: "Unity", icon: `${S}/multimedia/image-1.png` },
        { name: "Audacity", icon: `${S}/multimedia/image-2.png` },
      ],
    },
    {
      title: "Design",
      width: "col-lg-5",
      tools: [
        { name: "Blender", icon: `${S}/design/blender.png` },
        { name: "Tinkercad", icon: `${S}/maker-tools/image-1.png` },
        { name: "Photoshop", icon: `${S}/design/image-2.png` },
        { name: "Illustrator", icon: `${S}/design/image-3.png` },
        { name: "Maya", icon: `${S}/design/maya.png` },
      ],
    },
  ],
  [
    {
      title: "Code",
      width: "col-lg-6",
      tools: [
        { name: "Python", icon: `${S}/code/python.png` },
        { name: "P5.js", icon: `${S}/code/p5.png` },
        { name: "HTML5", icon: `${S}/code/html.png` },
        { name: "CSS", icon: `${S}/code/css.png` },
        { name: "PHP", icon: `${S}/code/php.png` },
        { name: "React", icon: `${S}/code/react.png` },
      ],
    },
    {
      title: "Development",
      width: "col-lg-3",
      tools: [
        { name: "Mit App Inventor", icon: `${S}/dev/inventor.png` },
        { name: "Unity", icon: `${S}/dev/unity.png` },
        { name: "GDevelop", icon: `${S}/dev/develop.png` },
      ],
    },
    {
      title: "AI/ML",
      width: "col-lg-3",
      tools: [
        { name: "TensorFlow", icon: `${S}/ml/image-1.png` },
        { name: "PyTorch", icon: `${S}/ml/image-2.png` },
        { name: "ML Tools", icon: `${S}/ml/image-3.png` },
      ],
    },
  ],
];
