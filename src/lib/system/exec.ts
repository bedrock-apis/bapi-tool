import { ChildProcess, spawn, type StdioOptions } from 'node:child_process';
import { existsSync } from 'node:fs';
import { platform } from 'node:process';

/**
 * CLI process execution utilities
 */
export class ExecProcess {
   /**Node process instance */
   public readonly process: ChildProcess;
   /**Exit code promise, may throw error */
   public readonly exitCode: Promise<number>;
   /**Failed property, for quick check */
   public readonly failed: Promise<boolean>;
   private constructor(process: ChildProcess) {
      this.process = process;
      this.exitCode = new Promise((resolve, reject) => {
         process.on('exit', code => {
            resolve(code ?? 0);
         });
         process.on('error', error => {
            reject(error);
         });
      });
      this.failed = this.exitCode.then(
         _ => _ !== 0,
         () => true
      );
   }
   /**
    * Execute a CLI command with arguments and get the exit code
    * @param command - The command to execute
    * @param options - Execution options including stdio piping
    * @returns Promise that resolves with the exit code
    */
   public static shell(command: string, stdio: StdioOptions = 'inherit'): ExecProcess {
      return new ExecProcess(spawn(command, [], { shell: true, stdio }));
   }
   public static async where(command: string): Promise<string[]> {
      const process = new ExecProcess(
         spawn(`${platform === 'win32' ? 'where' : 'command -v'} ${command}`, [], {
            shell: true,
            stdio: [null, 'pipe', 'pipe'],
         })
      );

      if (!process.process.stdout) {
         await process.exitCode;
         return [];
      }

      const data = (await Array.fromAsync(process.process.stdout.iterator()))
         .map(e => e.toString())
         .join('')
         .split(/\r\n|\n|\r/g)
         .filter(Boolean)
         .filter(existsSync);

      await process.exitCode;
      return data;
   }
   public static async invocable(command: string): Promise<boolean> {
      return this.where(command).then(e => Boolean(e.length));
   }
}
