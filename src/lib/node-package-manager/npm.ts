import { ExecProcess } from '../system';
import { NodePackageManager } from './base';

export class NPM extends NodePackageManager {
   public async init(): Promise<boolean> {
      return (await ExecProcess.shell('npm init --yes').exitCode) === 0;
   }
   public exec(cli: string): ExecProcess {
      return ExecProcess.shell('npm exec --no -- ' + cli);
   }
   public install(packages: string[], flag: 'development' | 'global' | 'local'): ExecProcess {
      const cmd: string[] = ['npm install'];
      switch (flag) {
         case 'development':
            cmd.push('--save-dev');
            break;
         case 'global':
            cmd.push('--global');
            break;
         case 'local':
         default:
            cmd.push('--save-prod');
            break;
      }
      cmd.push(...packages);
      return ExecProcess.shell(cmd.join(' '));
   }
   public run(script: string): ExecProcess {
      return ExecProcess.shell('npm run ' + script);
   }
   public uninstall(packages: string[]): ExecProcess {
      return ExecProcess.shell('npm uninstall ' + packages.join(' '));
   }
}
