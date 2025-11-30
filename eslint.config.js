// // eslint.config.js
// import js from "@eslint/js";
// import importPlugin from "eslint-plugin-import";
// import nPlugin from "eslint-plugin-n";
// import promisePlugin from "eslint-plugin-promise";

// export default [
//   // ESLint recommended rules
//   js.configs.recommended,

//   // Plugins
//   {
//     plugins: {
//       import: importPlugin,
//       n: nPlugin,
//       promise: promisePlugin
//     },

//     rules: {
//       // Import rules
//       "import/no-unresolved": "error",
//       "import/no-duplicates": "warn",

//       // Node rules
//       "n/no-missing-import": "warn",

//       // Promise rules
//       "promise/always-return": "off",
//       "promise/no-return-wrap": "error",

//       // Generic JS rules
//       "no-unused-vars": "warn",
//       "no-console": "off"
//     }
//   }
// ];


// eslint.config.js
import js from "@eslint/js";
import importPlugin from "eslint-plugin-import";
import nPlugin from "eslint-plugin-n";
import promisePlugin from "eslint-plugin-promise";

export default [
  // Recommended rules
  js.configs.recommended,

  {
    plugins: {
      import: importPlugin,
      n: nPlugin,
      promise: promisePlugin
    },

    languageOptions: {
      globals: {
        console: "readonly",  // allow console
        window: "readonly",   // if using browser globals
        document: "readonly",
        process: "readonly"   // Node process
      },
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },

    rules: {
      "no-unused-vars": "warn",
      "no-console": "off",         // optional, allow console
      "import/no-unresolved": "error",
      "import/no-duplicates": "warn",
      "n/no-missing-import": "warn",
      "promise/no-return-wrap": "error",
      "promise/always-return": "off"
    }
  }
];
