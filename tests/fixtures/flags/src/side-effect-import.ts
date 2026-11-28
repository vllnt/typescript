// Fails only under noUncheckedSideEffectImports: no file matches this path,
// and without the flag TypeScript ignores a side-effect import it cannot resolve.
import "./missing.css";
