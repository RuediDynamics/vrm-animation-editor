import { describe, expect, it } from 'vitest';
import { loadVrm, VrmLoadError } from './loadVrm';

const encode = (text: string) => new TextEncoder().encode(text).buffer;

describe('loadVrm', () => {
	it('lehnt Dateien ab, die kein glTF sind', async () => {
		await expect(loadVrm(encode('das ist kein Modell'))).rejects.toBeInstanceOf(VrmLoadError);
	});

	it('lehnt glTF-Modelle ohne VRM-Daten ab', async () => {
		const gltf = JSON.stringify({ asset: { version: '2.0' }, scene: 0, scenes: [{ nodes: [] }] });
		await expect(loadVrm(encode(gltf))).rejects.toThrow('kein VRM-Avatar');
	});

	it('nimmt auch einen Blob an', async () => {
		await expect(loadVrm(new Blob(['kaputt']))).rejects.toBeInstanceOf(VrmLoadError);
	});
});
