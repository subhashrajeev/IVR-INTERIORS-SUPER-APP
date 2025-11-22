module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      'expo-router/babel',
      'react-native-reanimated/plugin',
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './',
            '@/components': './components',
            '@/services': './services',
            '@/hooks': './hooks',
            '@/utils': './utils',
            '@/types': './types',
            '@/constants': './constants',
          },
        },
      ],
    ],
  };
};
