/** 
 * Runs only once when requested or when dependencies do not match with
 * what is available in cache. Runs always before `module.build` method
 * @param {import("@bedrock-apis/bapi/build").Init} i Dependency graph root
 */
export function init(i) {
   // Performs installation and optimization of given dependencies when
   // building is enabled, then following dependencies, such as filters,
   // are bundled to single JS file. Recommended for JS libraries. 
   // Bundling should be disabled for native packages.
   i.dependency("typescript", "https://...");
   i.script("cli", "python3", "");
   i.env('key', 'value');
   i.path("pyth");
}


/** 
 * Main entry point to create an build-graph
 * @param {import("@bedrock-apis/bapi/build").Build} b Build graph root
 * */
export function build(b) {
   // This creates a top level step. Top level steps have a name and can be
   // invoked by name when running `bapi build` (e.g. `bapi build run`).
   // This will evaluate the `run` step rather than the default step.
   // For a top level step to actually do something, it must depend on other
   // steps (e.g. a Run step, as we will see in a moment).
   const run_step = b.step("run", "Run the app");

   // Incremental flag forces the steps in chain to perform incremental
   // changes when necessary (e.g. a Watch step).
   run_step.incremental = true;

   const tsc = b.run("build");
   run_step.dependsOn(tsc.step);
}
