module.exports = {
  apps: [
    {
      name: 'banga-portal',
      script: 'node_modules/next/dist/bin/next',
      args: 'start',
      cwd: '/var/www/banga-portal',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      }
    }
  ]
};
