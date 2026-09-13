export function addExtensionCode(type: string, version: string): Promise<void> {
  const playerUrl = `${
    import.meta.env.VITE_SAAS_API_URL
  }/public/public-extensions/${type}/${version}/${type}-player.js`;
  const appUrl = `${
    import.meta.env.VITE_SAAS_API_URL
  }/public/public-extensions/${type}/${version}/${type}-app.js`;

  return new Promise((resolve) => {
    let count = 0;
    const playerScript = document.createElement("script");
    playerScript.onload = () => {
      count++;
      if (count === 2) setTimeout(() => resolve(), 500);
    };
    playerScript.src = playerUrl;
    document.getElementsByTagName("head")[0].appendChild(playerScript);

    const appScript = document.createElement("script");
    appScript.onload = () => {
      count++;
      if (count === 2) setTimeout(() => resolve(), 500);
    };
    appScript.src = appUrl;
    document.getElementsByTagName("head")[0].appendChild(appScript);
  });
}
