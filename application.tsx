import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import cx from "classnames";
import ReactDOM from "react-dom";
import App from "@daap/App";
import { IStore, store } from "@daap/store/store";
import { connect, Provider } from "react-redux";
import { IntegrationContextProvider, useAppRootSelector } from "@daap/integration";
import "@daap/objects/register-object";
import "@daap/objects/font-preloader";
import {
  registerExternalObject,
  unregisterObject,
  getAppObjectDefinition,
} from "webslider-sdk/lib/objects/objects-register";
import DevelopmentManager from "@daap/utils/development/DevelopmentManager";
import { DevelopmentContextProvider } from "@daap/utils/development/DevelopmentProvider";
import { PreviewTimelineContextProvider } from "@daap/utils/preview-timeline-provider/PreviewTimelineProvider";
import {
  registerExternalAnimation,
  unregisterAnimation,
} from "webslider-sdk/lib/animations/animations-register";
import { registerPlugin } from "webslider-sdk/lib/plugins/plugins-register";
import { PagePreviewInternal } from "@daap/panels/pages-simplified/PagePreview";
import { generateImages } from "@daap/utils/image-generator/image-generator-utils";
import css from "@daap/App.module.scss";
import MainHeader from "@daap/integration/components/main-header/SassMainHeader";
import { HotkeysProvider, PortalProvider } from "@blueprintjs/core";
import { ExportProvider } from "@daap/utils/export-provider/ExportProvider";
import SearchPage from "@daap/pages/search/search";
import "@daap/global.scss";
import MobileRestriction from "@daap/integration/components/mobile-restriction/MobileRestriction";
import { IGlobals } from "@daap/globals";

const global = window as unknown as IGlobals;

const Editor = (props: ReturnType<typeof mapStateToProps>) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const [portalRoot, setPortalRoot] = useState<any>();

  useEffect(() => {
    setPortalRoot(
      document.getElementsByClassName("daap-forcerefresh-app")?.[0],
    );
  });

  return (
    <PortalProvider portalContainer={portalRoot}>
      <DevelopmentContextProvider>
        <IntegrationContextProvider>
          <DevelopmentManager />
          <ExportProvider>
            <PreviewTimelineContextProvider>
              <div className={cx(css.main, "daap-forcerefresh-app")}>
                <MobileRestriction />
                <div style={{ flex: "1 1 auto", display: "flex", flexDirection: "column", minHeight: 0 }}>
                  <MainHeader className={css.header} />
                  <App className={css.editor} />
                </div>
              </div>
              <div ref={overlayRef} />
            </PreviewTimelineContextProvider>
          </ExportProvider>
        </IntegrationContextProvider>
      </DevelopmentContextProvider>
    </PortalProvider>
  );
};

function mapStateToProps(state: IStore) {
  return { userData: state.account.userData };
}

const EditorConnected = connect(mapStateToProps)(Editor);

function application(): {
  component: React.ReactElement;
  useAppRootSelector: any;
} {
  return {
    component: (
      <Provider store={store}>
        <HotkeysProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/search" />} />
              <Route path="/editor" element={<EditorConnected />} />
              <Route path="/search" element={<SearchPage />} />
            </Routes>
          </BrowserRouter>
        </HotkeysProvider>
      </Provider>
    ),
    useAppRootSelector: useAppRootSelector,
  };
}

const data = application();
ReactDOM.render(
  data.component,
  document.getElementById((data.useAppRootSelector as any)()),
);


if (!global.WebSlider_GlobalScope) {
  global.WebSlider_GlobalScope = {};
}

global.WebSlider_GlobalScope.registerExternalObject = registerExternalObject;
global.WebSlider_GlobalScope.unregisterObject = unregisterObject;
global.WebSlider_GlobalScope.getAppObjectDefinition = getAppObjectDefinition;
global.WebSlider_GlobalScope.PagePreviewInternal = PagePreviewInternal;
global.WebSlider_GlobalScope.generateImages = generateImages;
global.WebSlider_GlobalScope.registerExternalAnimation = registerExternalAnimation;
global.WebSlider_GlobalScope.unregisterAnimation = unregisterAnimation;
global.WebSlider_GlobalScope.registerPlugin = registerPlugin;

(window as any).React = React;
(window as any).ReactDOM = ReactDOM;
