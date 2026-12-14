import { ExecProcess } from '../system';
import { NodePackageManager } from './base';

export class PNPM extends NodePackageManager {
   public async init(): Promise<boolean> {
      return (await ExecProcess.shell('pnpm init --yes').exitCode) === 0;
   }
   public exec(cli: string): ExecProcess {
      return ExecProcess.shell('pnpm exec ' + cli);
   }
   public install(packages: string[], flag: 'development' | 'global' | 'local'): ExecProcess {
      const cmd: string[] = ['pnpm add'];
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
      return ExecProcess.shell('pnpm run ' + script);
   }
   public uninstall(packages: string[]): ExecProcess {
      return ExecProcess.shell('pnpm remove ' + packages.join(' '));
   }
}
