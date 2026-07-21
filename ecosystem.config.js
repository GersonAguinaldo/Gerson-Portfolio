module.exports = {
  apps: [{
    name: 'gerson-portfolio',
    script: 'npm',
    args: 'run dev',
    cwd: '/home/coder/Gerson',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 9000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};
