import "@pixi-spine/all-3.8";
import type { SkeletonData } from "@pixi-spine/all-3.8";
import { Loader, type LoaderResource, type Texture } from "pixi.js";
import type { AssetKey } from "../config/assets.manifest";
import type { AssetDefinition, SymbolKey } from "../types/game.types";

export class AssetsManager {
  private static instance: AssetsManager | null = null;
  private readonly resources = new Map<AssetKey, LoaderResource>();

  private constructor() {}

  static getInstance(): AssetsManager {
    if (!AssetsManager.instance) {
      AssetsManager.instance = new AssetsManager();
    }
    return AssetsManager.instance;
  }

  loadManifest(manifest: readonly AssetDefinition<AssetKey>[]): Promise<void> {
    const loader = Loader.shared;

    manifest.forEach((asset) => {
      if (!loader.resources[asset.name]) {
        loader.add(asset.name, asset.url, asset.options);
      }
    });

    return new Promise((resolve, reject) => {
      const errorBinding = loader.onError.add((error) => {
        loader.onError.detach(errorBinding);
        reject(error);
      });

      loader.load((_, resources) => {
        loader.onError.detach(errorBinding);

        manifest.forEach((asset) => {
          const resource = resources[asset.name];
          if (resource) {
            this.resources.set(asset.name, resource);
          }
        });

        resolve();
      });
    });
  }

  getTexture(key: AssetKey): Texture {
    const resource = this.resources.get(key);
    if (!resource?.texture) {
      throw new Error(`Texture asset "${key}" is not loaded.`);
    }
    return resource.texture;
  }

  getSpineData(key: SymbolKey): SkeletonData {
    const resource = this.resources.get(key);
    if (!resource?.spineData) {
      throw new Error(`Spine asset "${key}" is not loaded.`);
    }
    return resource.spineData;
  }
}
