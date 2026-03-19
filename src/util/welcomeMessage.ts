import env from '@config/env';
import chalk from 'chalk';

export default function welcomeMessage() {
    const ascii = `
        _  _           _____  _____  ______  _____   ___  ______ 
      ( \\/ )         /  ___||_   _|| ___ \\/  __ \\ / _ \\ | ___ \\
        \\  /  ______  \\ \`--.   | |  | |_/ /| /  \\// /_\\ \\| |_/ /
        \\/  |______|  \`--. \\  | |  |    / | |    |  _  ||    / 
        ||           /\\__/ / _| |_ | |\\ \\ | \\__/\\| | | || |\\ \\ 
        \\/           \\____/  \\___/ \\_| \\_| \\____/\\_| |_/\\_| \\_|
  `;

  const mode =
    env.MODE === 'development'
      ? chalk.blue('Desarrollo')
      : chalk.green('Producción');

  const port = chalk.yellow(env.PORT);
  const message = `Servidor iniciado en modo ${mode} en el puerto ${port}`;

  console.log(chalk.blue(ascii));
  console.log(chalk.blue('• ') + message + '\n');
}
