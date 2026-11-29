'use client';

import { formatDate1 } from '@/lib/utils';
import { Download } from 'lucide-react';
import React, { useState } from 'react';
import { buttonVariants } from '../ui/button';

interface IFile {
	url: string;
	filename: string;
	date: number;
}

// { filename: string, date: number }
type IBuildDatedFilename = Omit<IFile, 'url'>;

// { url: string, filename?: string }
interface IFileDownloadButton
	extends Omit<IFile, 'filename' | 'date'>, Partial<Pick<IFile, 'filename'>> {}

/**
 * Gets the default file name of the file to be downloaded
 * @param params - { url: string, filename?: string }
 * @returns Filename string
 */
const getDefaultFileName = (params: IFileDownloadButton): string => {
	if (params.filename) return params.filename;

	/**
	 * cleanUrl constant returns the path of the source of file in public (e.g. /resume.pdf)
	 * extracted constant returns the filename (e.g. resume.pdf)
	 */
	const cleanUrl: string = params.url.split('?')[0].split('#')[0];
	const extracted: string | undefined = cleanUrl.split('/').pop();

	return extracted ? decodeURIComponent(extracted) : 'download.pdf';
};

/**
 * Builds filename with date today included
 * @param params Data type is { filename: string, date: number }
 * @returns Filename string
 */
const buildDatedFilename = (params: IBuildDatedFilename): string => {
	const lastDotIndex: number = params.filename.lastIndexOf('.');
	const stamp: string = formatDate1({ date: params.date });

	if (lastDotIndex > 0) {
		/**
		 * base returns the name of the file (e.g. resume)
		 * ext returns the extension of the file including the dot (.pdf)
		 */
		const base: string = params.filename.slice(0, lastDotIndex);
		const ext: string = params.filename.slice(lastDotIndex);

		return `${base}-${stamp}${ext}`;
	}

	return `${params.filename}-${stamp}.pdf`;
};

const FileDownloadButton = ({ url, filename }: IFileDownloadButton): React.JSX.Element => {
	const [IsSaving, setIsSaving] = useState<boolean>(false);

	const resolvedName: string = getDefaultFileName({ url, filename });

	const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
		const date: number = Date.now();
		const datedFilename: string = buildDatedFilename({ filename: resolvedName, date });

		if (typeof window === 'undefined' || !('showSaveFilePicker' in window)) return;

		e.preventDefault();
		if (IsSaving) return;

		setIsSaving(true);
		try {
			const handle: FileSystemFileHandle = await window.showSaveFilePicker({
				suggestedName: datedFilename,
				types: [
					{
						description: 'PDF Document',
						accept: { 'application/pdf': ['.pdf'] },
					},
				],
			});

			const response: Response = await fetch(url);
			if (!response.ok) {
				throw new Error(`Failed to fetch file: ${response.statusText}`);
			}

			const blob = await response.blob();
			const writable = await handle.createWritable();
			await writable.write(blob);
			await writable.close();
		} catch (error: unknown) {
			if (error instanceof DOMException && error.name === 'AbortError') {
				return;
			}
			console.error('Failed to save resume: ', error);
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<a
			href={url}
			onClick={handleDownload}
			className={buttonVariants({ variant: 'secondary', size: 'xl' })}>
			<Download data-icon='inline-start' />
			Download CV
		</a>
	);
};

export default FileDownloadButton;
