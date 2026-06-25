import app from './src/app.js';
import { config } from './src/config/constants.js';

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
});
