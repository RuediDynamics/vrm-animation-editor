import { describe, expect, it } from 'vitest';
import { loadVrm, VrmLoadError } from './loadVrm';

const encode = (text: string) => new TextEncoder().encode(text).buffer;

describe('loadVrm', () => {
	it('rejects files that are not glTF', async () => {
		await expect(loadVrm(encode('this is not a model'))).rejects.toBeInstanceOf(VrmLoadError);
	});

	it('rejects glTF models without VRM data', async () => {
		const gltf = JSON.stringify({ asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [] }] });
		await expect(loadVrm(encode(gltf))).rejects.toThrow('not a VRM avatar');
	});

	it('accepts a Blob as well', async () => {
		await expect(loadVrm(new Blob(['broken']))).rejects.toBeInstanceOf(VrmLoadError);
	});
});
