export class Build {
   private key_words: Map<string, BuildStep> = new Map();
   public addFilter(name: string): Filter {
      return new Filter(name);
   }

   public step(keyword: string, description: string): Step {
      if (this.key_words.has(keyword))
         throw new ReferenceError('Step with keyword ' + keyword + ' already exists');

      const step = new Step();
      this.key_words.set(keyword, { keyword, description, step });
      return step;
   }

   public run(cli: string): Run {
      void cli;

      return new Run();
   }
}

export interface BuildStep {
   keyword: string;
   description: string;
   step: Step;
}

export class Filter {
   public readonly name: string;
   public constructor(name: string) {
      this.name = name;
   }
}

export class Step {
   private depends: Set<Step> = new Set();
   public dependsOn(step: Step): void {
      if (this.isRecurrent(step)) {
         throw new ReferenceError('Recurrent step reference');
      }

      this.depends.add(step);
   }

   private isRecurrent(step: Step): boolean {
      for (const s of this.depends) {
         if (s === step) return true;
         if (s.isRecurrent(step)) return true;
      }

      return false;
   }
}

export class Run {
   public readonly step: Step = new Step();
}
