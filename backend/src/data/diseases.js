const diseases = {
  Apple: {
    Apple_scab: {
      name: "Apple Scab",
      description: "A fungal disease causing dark olive-green spots on leaves and fruit.",
    },
    Black_rot: {
      name: "Black Rot",
      description: "A fungal disease causing leaf spots, fruit rot, and branch cankers.",
    },
    Cedar_apple_rust: {
      name: "Cedar Apple Rust",
      description: "A fungal disease causing bright orange spots on apple leaves.",
    },
    healthy: {
      name: "Healthy",
      description: "The apple plant appears healthy.",
    },
  },

  Blueberry: {
    healthy: {
      name: "Healthy",
      description: "The blueberry plant appears healthy.",
    },
  },

  Cherry: {
    Powdery_mildew: {
      name: "Powdery Mildew",
      description: "A fungal disease producing white powdery patches on leaves and shoots.",
    },
    healthy: {
      name: "Healthy",
      description: "The cherry plant appears healthy.",
    },
  },

  Corn: {
    Cercospora_leaf_spot: {
      name: "Cercospora Leaf Spot (Gray Leaf Spot)",
      description: "A fungal disease causing rectangular gray lesions on corn leaves.",
    },
    Common_rust: {
      name: "Common Rust",
      description: "A fungal disease producing reddish-brown pustules on leaves.",
    },
    Northern_Leaf_Blight: {
      name: "Northern Leaf Blight",
      description: "A fungal disease causing long cigar-shaped lesions on leaves.",
    },
    healthy: {
      name: "Healthy",
      description: "The corn plant appears healthy.",
    },
  },

  Grape: {
    Black_rot: {
      name: "Black Rot",
      description: "A fungal disease causing dark spots on leaves and shriveled fruit.",
    },
    Esca: {
      name: "Esca (Black Measles)",
      description: "A complex grapevine disease affecting leaves, wood, and fruit.",
    },
    Leaf_blight: {
      name: "Leaf Blight",
      description: "A fungal disease causing brown lesions and leaf death.",
    },
    healthy: {
      name: "Healthy",
      description: "The grape plant appears healthy.",
    },
  },

  Orange: {
    Haunglongbing: {
      name: "Citrus Greening (HLB)",
      description: "A bacterial disease causing yellow shoots, misshapen fruit, and tree decline.",
    },
  },

  Peach: {
    Bacterial_spot: {
      name: "Bacterial Spot",
      description: "A bacterial disease causing dark spots on leaves and fruit.",
    },
    healthy: {
      name: "Healthy",
      description: "The peach plant appears healthy.",
    },
  },

  Pepper: {
    Bacterial_spot: {
      name: "Bacterial Spot",
      description: "A bacterial disease causing water-soaked lesions that turn brown.",
    },
    healthy: {
      name: "Healthy",
      description: "The pepper plant appears healthy.",
    },
  },

  Potato: {
    Early_blight: {
      name: "Early Blight",
      description: "A fungal disease causing concentric brown spots on older leaves.",
    },
    Late_blight: {
      name: "Late Blight",
      description: "A destructive disease causing dark lesions and rapid plant collapse.",
    },
    healthy: {
      name: "Healthy",
      description: "The potato plant appears healthy.",
    },
  },

  Raspberry: {
    healthy: {
      name: "Healthy",
      description: "The raspberry plant appears healthy.",
    },
  },

  Soybean: {
    healthy: {
      name: "Healthy",
      description: "The soybean plant appears healthy.",
    },
  },

  Squash: {
    Powdery_mildew: {
      name: "Powdery Mildew",
      description: "A fungal disease producing white powder-like growth on leaves.",
    },
  },

  Strawberry: {
    Leaf_scorch: {
      name: "Leaf Scorch",
      description: "A fungal disease causing reddish-purple leaf margins and drying.",
    },
    healthy: {
      name: "Healthy",
      description: "The strawberry plant appears healthy.",
    },
  },

  Tomato: {
    Bacterial_spot: {
      name: "Bacterial Spot",
      description: "A bacterial disease causing dark spots on leaves and fruit.",
    },
    Early_blight: {
      name: "Early Blight",
      description: "A fungal disease causing target-like brown lesions on leaves.",
    },
    Late_blight: {
      name: "Late Blight",
      description: "A severe disease causing dark lesions and rapid plant death.",
    },
    Leaf_Mold: {
      name: "Leaf Mold",
      description: "A fungal disease producing yellow spots and olive-green mold beneath leaves.",
    },
    Septoria_leaf_spot: {
      name: "Septoria Leaf Spot",
      description: "A fungal disease causing many small circular leaf spots.",
    },
    Spider_mites: {
      name: "Spider Mites",
      description: "A pest infestation causing yellow speckling and fine webbing on leaves.",
    },
    Target_Spot: {
      name: "Target Spot",
      description: "A fungal disease producing circular brown lesions with concentric rings.",
    },
    Tomato_Yellow_Leaf_Curl_Virus: {
      name: "Tomato Yellow Leaf Curl Virus",
      description: "A viral disease causing curled yellow leaves and stunted growth.",
    },
    Tomato_mosaic_virus: {
      name: "Tomato Mosaic Virus",
      description: "A viral disease causing mottled leaves and reduced fruit production.",
    },
    healthy: {
      name: "Healthy",
      description: "The tomato plant appears healthy.",
    },
  },

  unknown: {
    unknown: {
      name: "Unknown",
      description: "No information available for this plant/disease combination.",
    },
  },
};

export default diseases;