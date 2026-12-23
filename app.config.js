export default {
    expo: {
      name: "Mealmate",
      slug: "mealmate",
      version: "1.0.0",
      orientation: "portrait",
      icon: "./assets/images/icon.png",
      scheme: "myapp",
      userInterfaceStyle: "automatic",
      newArchEnabled: false,
      ios: {
        supportsTablet: true,
        config: {
          googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_API_KEY
        }
      },
      android: {
        package: "com.yourcompany.firstapp",
        adaptiveIcon: {
          foregroundImage: "./assets/images/adaptive-icon.png",
          backgroundColor: "#ffffff"
        },
        config: {
          googleMaps: {
            apiKey: process.env.EXPO_PUBLIC_GOOGLE_API_KEY
          }
        }
      },
      web: {
        bundler: "metro",
        output: "static",
        favicon: "./assets/images/favicon.png"
      },
      plugins: [
        "expo-router",
        [
          "expo-splash-screen",
          {
            image: "./assets/images/splash-icon.png",
            imageWidth: 200,
            resizeMode: "contain",
            backgroundColor: "#ffffff"
          }
        ]
      ],
      experiments: {
        typedRoutes: true
      }
    }
  };
  
