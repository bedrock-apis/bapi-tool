import type { ExecProcess } from '../system';

export abstract class NodePackageManager {
   public abstract init(): Promise<boolean>;
   public abstract exec(cli: string): ExecProcess;
   public abstract install(packages: string[], flag: 'development' | 'global' | 'local'): ExecProcess;
   public abstract run(script: string): ExecProcess;
   public abstract uninstall(packages: string[]): ExecProcess;
}
