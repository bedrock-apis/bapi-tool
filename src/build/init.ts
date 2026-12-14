export class Init {
   public dependency(name: string, src: string): InitDependency {
      void name;
      void src;

      return new InitDependency();
   }
}

export class InitDependency {}
export class RepoDependency {}
