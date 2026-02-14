
/** * This is a sample Tailwind CSS configuration file. You can customize it to fit your project's needs.
 * For more information on how to configure Tailwind CSS, see the official documentation:
 * https://tailwindcss.com/docs/tailwind-configuration
 *
 * In this configuration, we extend the default theme with custom keyframes and animations for a subtle drifting effect on canvas elements. You can adjust the keyframe values and animation durations to achieve the desired visual effect.
 *
 * To use this configuration, ensure you have Tailwind CSS installed in your project and that this file is located at the root of your project. Then, you can run your build process to generate the necessary CSS based on this configuration.                         
**/

import type { Config } from "tailwindcss";
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}







// tailwind.config.ts
export default {
  theme: {
    extend: {
      keyframes: {
        canvasDrift: {
          "0%": { transform: "translate3d(-0.8%, -0.6%, 0) scale(1.06)" },
          "50%": { transform: "translate3d(0.8%, 0.4%, 0) scale(1.06)" },
          "100%": { transform: "translate3d(-0.8%, -0.6%, 0) scale(1.06)" },
        },
        canvasDriftMd: {
          "0%": { transform: "translate3d(-1.4%, -1.0%, 0) scale(1.08)" },
          "50%": { transform: "translate3d(1.4%, 0.8%, 0) scale(1.08)" },
          "100%": { transform: "translate3d(-1.4%, -1.0%, 0) scale(1.08)" },
        },
      },
      animation: {
        "canvas-drift": "canvasDrift 14s ease-in-out infinite",
        "canvas-drift-md": "canvasDriftMd 18s ease-in-out infinite",
      },
    },
  },
};

