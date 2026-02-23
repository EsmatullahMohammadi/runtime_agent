import { initErrorLogger } from "./errorLogger";
import { initDragAndDropWrapperRuntime } from "./initDragAndDropRuntime";
import { initRouteLoader } from "./routeLoader";

(function () {
  initErrorLogger();
  initRouteLoader();
  initDragAndDropWrapperRuntime();
})();
