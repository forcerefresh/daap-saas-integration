import {
  Button,
  Dialog,
  DialogBody,
  Menu,
  MenuDivider,
  MenuItem,
  Popover,
} from "@blueprintjs/core";
import axios from "axios";
import { connect } from "react-redux";
import { IStore } from "@daap/store/store";
import { AccountComponentProps } from "@daap/integration";
import { GoogleReCaptchaProvider } from "react-google-recaptcha-v3";
import Login from "./login/Login";
import { AUTH_LOGOUT } from "./login/constants";
import css from "./AccountButton.module.scss";
import { useEffect, useMemo, useRef, useState } from "react";

const KEEPALIVE_INTERVAL_MS = 1 * 60 * 1000;

type IAccountButtonProps = ReturnType<typeof mapStateToProps> &
  AccountComponentProps;

export function AccountButton(props: IAccountButtonProps) {
  const { account, placement } = props;

  // editor header prompts for login on load; search header offers logout only
  const autoShowPrompt = placement === "editor-header";
  const logoutOnly = placement === "search-header";

  const [loginOpen, setLoginOpen] = useState(false);

  const dialog = useMemo(() => {
    return (
      <Dialog
        canOutsideClickClose={false}
        canEscapeKeyClose={false} // ← This disables ESC closing
        isCloseButtonShown={false}
        isOpen={loginOpen}
        onClose={() => {
          setLoginOpen(false);
        }}
      >
        <DialogBody>
          <GoogleReCaptchaProvider
            reCaptchaKey={import.meta.env.VITE_APP_RECAPTCHA_SITE_KEY!}
          >
            <Login
              requestClose={() => {
                setLoginOpen(false);
              }}
            />
          </GoogleReCaptchaProvider>
        </DialogBody>
      </Dialog>
    );
  }, [setLoginOpen, loginOpen]);

  const loginRef = useRef<any>(null);

  useEffect(() => {
    if (autoShowPrompt) {
      setTimeout(() => {
        if (!account?.userDataLoading) {
          if (!account?.userData?.displayName) {
            loginRef.current?.click?.();
          } else {
            // const template = localStorage.get("pendingTemplate");
            // TODO: load and apply
          }
        }
      }, 200);
    }
  }, [account, autoShowPrompt]);

  useEffect(() => {
    if (autoShowPrompt && typeof account.userData?.displayName !== "undefined") {
      const intervalHandle = setInterval(() => {
        //TODO: replace with keepalive/ping
        axios.get("/api/v1/me").then(() => {});
      }, KEEPALIVE_INTERVAL_MS);
      return () => {
        clearInterval(intervalHandle);
      };
    }
  }, [account, autoShowPrompt]);

  if (
    account.userDataLoading ||
    typeof account.userData?.displayName === "undefined"
  ) {
    return (
      <>
        <Button
          minimal
          icon="person"
          loading={account.userDataLoading}
          style={{ marginRight: "0px" }}
          ref={loginRef}
          onClick={() => {
            setLoginOpen(true);
          }}
        >
          {account.userDataLoading ? "Loading..." : "Log in"}
        </Button>
        {dialog}
      </>
    );
  }

  return (
    <>
      <Popover
        position={"bottom-right"}
        className="bp5-light"
        content={
          <Menu className={css.contextMenu}>
            <MenuDivider title="Account" />
            {!logoutOnly && (
              <MenuItem
                text="Settings"
                icon="cog"
                onClick={() => {
                  const event = new CustomEvent("OPEN_ACCOUNT_SETTINGS");
                  window.dispatchEvent(event);
                }}
              />
            )}

            <MenuDivider />

            <a href={AUTH_LOGOUT}>
              <MenuItem icon="log-out" text="Logout" />
            </a>
          </Menu>
        }
      >
        <Button
          minimal
          rightIcon="caret-down"
          style={{ marginRight: "0px" }}
          icon="person"
        >
          {account.userData?.displayName}
        </Button>
      </Popover>
      {dialog}
    </>
  );
}

const mapStateToProps = (state: IStore) => {
  return {
    account: state.account,
  };
};

export default connect(mapStateToProps)(AccountButton);
