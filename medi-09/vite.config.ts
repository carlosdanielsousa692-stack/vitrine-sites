import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  const disableHmr = env.DISABLE_HMR === 'true';

  return {
    publicDir: false,
    server: {
      hmr: !disableHmr,
      watch: disableHmr ? null : {},
    },
  };
});
