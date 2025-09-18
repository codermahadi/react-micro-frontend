import StyleDictionary from 'style-dictionary';
import { fileHeader } from 'style-dictionary/utils';

// Custom format for Tailwind CSS configuration
StyleDictionary.registerFormat({
  name: 'tailwind/config',
  format: function(dictionary) {
    const tokens = {};
    
    dictionary.allTokens.forEach(function(token) {
      const path = token.path.slice(0, -1); // Remove the last element (the token name)
      const name = token.path[token.path.length - 1];
      
      let current = tokens;
      path.forEach(function(segment) {
        if (!current[segment]) {
          current[segment] = {};
        }
        current = current[segment];
      });
      
      current[name] = token.value;
    });
    
    return `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./index.html"
  ],
  theme: {
    extend: ${JSON.stringify(tokens, null, 6)}
  },
  plugins: [],
};`;
  }
});

// Custom format for TypeScript types
StyleDictionary.registerFormat({
  name: 'typescript/es6-declarations',
  format: function({ dictionary, file, options }) {
    const { outputReferences } = options;
    return (
      fileHeader({ file }) +
      `export interface DesignTokens {\n` +
      dictionary.allTokens
        .map(function(token) {
          const value = outputReferences && token.isSource ? token.value : token.value;
          return `  '${token.name}': '${value}';`;
        })
        .join('\n') +
      `\n}\n\n` +
      `export const tokens: DesignTokens = {\n` +
      dictionary.allTokens
        .map(function(token) {
          const value = outputReferences && token.isSource ? token.value : token.value;
          return `  '${token.name}': '${value}',`;
        })
        .join('\n') +
      `\n};\n`
    );
  },
});

const config = {
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
        },
      ],
    },
    js: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.js',
          format: 'javascript/es6',
        },
      ],
    },
    tailwind: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tailwind.config.js',
          format: 'tailwind/config',
        },
      ],
    },
    ts: {
      transformGroup: 'js',
      buildPath: 'dist/',
      files: [
        {
          destination: 'tokens.d.ts',
          format: 'typescript/es6-declarations',
          options: {
            outputReferences: true,
          },
        },
      ],
    },
  },
};

const sd = new StyleDictionary(config);
await sd.buildAllPlatforms();

console.log('✅ Build completed!');