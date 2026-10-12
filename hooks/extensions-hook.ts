import { IExtensionItem } from "webslider-sdk/lib/objects/i-extensions";
import axios from "axios";
import { IExtensionsHook } from "@daap/integration/core/i-hooks";

export const useExtensionsHook = (): IExtensionsHook => {
  const getExtensions = (
    from: number,
    search?: string,
    tags?: string[],
    missingExtensions?: string[],
    apiKey?: string,
  ): Promise<{ data: IExtensionItem[] }> => {
    return axios.get(`/api/v1/available-extensions`).then((response) => {
      return { data: response.data.data ?? [] };
    });
  };

  const getInstalledExtensions = (): Promise<{ data: IExtensionItem[] }> => {
    return axios.get(`/api/v1/extensions`).then((response) => response.data);
  };

  const installExtension = async (
    extension: IExtensionItem,
  ): Promise<IExtensionItem> => {
    await axios.post(`/api/v1/extensions`, extension);
    return Promise.resolve(extension);
  };

  const uninstallExtension = async ({
    type,
  }: {
    type: number;
  }): Promise<IExtensionItem> => {
    const response = await axios.delete(`/api/v1/extensions/${type}`);
    return response.data.data;
  };

  return {
    getExtensions,
    getInstalledExtensions,
    installExtension,
    uninstallExtension,
  };
};
